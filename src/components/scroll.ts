import {useEffect, useState} from 'react';

// Three scroll moments, one per part of the page, each tied to what the reader
// is doing there: the headline hands over to the header as you leave the top,
// About inks in as you read it, and the Research figure follows the paper in
// view. All of them stand still for anyone who prefers reduced motion, and the
// page reads the same without them.

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `onFrame` at most once per frame on scroll and resize. */
function onScrollFrame(onFrame: () => void, onResize?: () => void) {
  let frame = 0;
  const schedule = () => {
    if (!frame) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        onFrame();
      });
    }
  };
  const resize = () => {
    onResize?.();
    schedule();
  };
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', resize);
  resize();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', resize);
  };
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/**
 * As the masthead headline scrolls away it lifts, shrinks a little and fades,
 * and the same words appear in the header under the name, which lifts to make
 * room for them.
 */
export function useHeadlineHandover(headlineId: string, identityId: string) {
  useEffect(() => {
    const headline = document.getElementById(headlineId);
    const identity = document.getElementById(identityId);
    const name = identity?.previousElementSibling as HTMLElement | null;
    if (!headline || !identity || !name) return;
    const LIFT = 9;
    const isStill = prefersReducedMotion();
    let travel = 1;

    const measure = () => {
      headline.style.transform = '';
      const box = headline.getBoundingClientRect();
      // Scroll distance from the top of the page until the headline's bottom
      // edge meets the header.
      travel = Math.max(1, box.bottom + window.scrollY - 80);
    };

    const paint = () => {
      const progress = clamp(window.scrollY / travel);
      if (isStill) {
        identity.style.opacity = progress >= 1 ? '1' : '0';
        return;
      }
      headline.style.transformOrigin = 'left bottom';
      headline.style.transform = `translateY(${progress * -24}px) scale(${1 - progress * 0.08})`;
      headline.style.opacity = String(1 - progress * 0.85);
      const handover = clamp((progress - 0.55) / 0.45);
      name.style.transform = `translateY(${-handover * LIFT}px)`;
      identity.style.opacity = String(handover);
      identity.style.transform = `translateY(${(1 - handover) * 6 - handover * LIFT}px)`;
    };

    const stop = onScrollFrame(paint, measure);
    return () => {
      stop();
      [headline, identity, name].forEach(element => {
        element.style.transform = '';
        element.style.opacity = '';
      });
    };
  }, [headlineId, identityId]);
}

/**
 * Words in the block start pale and take on full ink as they rise into the
 * reading part of the screen, left to right along each line. Only the bottom
 * fifth of the viewport is ever pale, so the text being read is always at
 * full contrast.
 */
export function useInk(containerId: string) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container || prefersReducedMotion()) return;
    // Links keep their colour throughout: a faded link cannot keep its contrast.
    const words = Array.from(container.querySelectorAll<HTMLElement>('p > *')).filter(
      word => !word.querySelector('a'),
    );
    let marks: number[] = [];
    // Pale enough to see the ink arrive, dark enough to stay readable (4.5:1).
    const PALE = 0.56;

    const measure = () => {
      marks = words.map(word => {
        const box = word.getBoundingClientRect();
        const paragraph = (word.parentElement ?? container).getBoundingClientRect();
        const lineHeight = parseFloat(getComputedStyle(word).lineHeight) || 30;
        // Position along the reading path: the line's top plus how far along
        // the line the word sits, as a share of one line height.
        const along = paragraph.width ? (box.left - paragraph.left) / paragraph.width : 0;
        return box.top + window.scrollY + along * lineHeight;
      });
    };

    const paint = () => {
      const edge = window.scrollY + window.innerHeight * 0.8;
      const span = 90;
      words.forEach((word, i) => {
        const ink = clamp((edge - marks[i]) / span);
        word.style.opacity = String(PALE + (1 - PALE) * ink);
      });
    };

    // Line breaks move once the web fonts arrive.
    document.fonts?.ready.then(() => {
      measure();
      paint();
    });
    const stop = onScrollFrame(paint, measure);
    return () => {
      stop();
      words.forEach(word => {
        word.style.opacity = '';
      });
    };
  }, [containerId]);
}

/**
 * The index of the list item nearest the reading line (40% down the screen),
 * for a figure that follows the list.
 */
export function useFollowedItem(listId: string, isEnabled: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list || !isEnabled) return;
    const items = Array.from(list.children) as HTMLElement[];
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.4;
      let nearest = 0;
      let best = Infinity;
      items.forEach((item, i) => {
        const box = item.getBoundingClientRect();
        const distance = box.top <= line && box.bottom >= line ? 0 : Math.min(Math.abs(box.top - line), Math.abs(box.bottom - line));
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      });
      setIndex(current => (current === nearest ? current : nearest));
    });
  }, [listId, isEnabled]);
  return index;
}

export {prefersReducedMotion};

/**
 * For a panel that stays in view (position: sticky) beside a list: which item
 * it should show. While the panel holds still and the list scrolls past, the
 * items take equal turns in order, so each one gets its moment with the whole
 * panel on screen. Before the panel starts holding still it shows the first
 * item; once it starts to leave, the last.
 */
export function usePanelStep(panelId: string, count: number, isEnabled: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const panel = document.getElementById(panelId);
    const container = panel?.parentElement;
    if (!panel || !container || !isEnabled) return;
    return onScrollFrame(() => {
      const box = container.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(panel).top) || 0;
      // How far the panel can travel while holding still.
      const travel = Math.max(1, box.height - panel.offsetHeight);
      const progress = clamp((stickyTop - box.top) / travel);
      const next = Math.min(count - 1, Math.floor(progress * count));
      setStep(current => (current === next ? current : next));
    });
  }, [panelId, count, isEnabled]);
  return step;
}
