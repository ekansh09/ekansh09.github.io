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
 * For a pinned stage followed by spacer steps inside its track: which step the
 * reader is on. The stage holds still while the spacers scroll past; each
 * spacer is one step's worth of scrolling.
 */
export function usePinnedStep(trackId: string, stageId: string, count: number, isEnabled: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const track = document.getElementById(trackId);
    const stage = document.getElementById(stageId);
    if (!track || !stage || !isEnabled) return;
    const spacer = stage.nextElementSibling as HTMLElement | null;
    return onScrollFrame(() => {
      const stepLength = Math.max(1, spacer?.offsetHeight ?? stage.offsetHeight);
      const scrolled = stage.getBoundingClientRect().top - track.getBoundingClientRect().top;
      const next = Math.min(count - 1, Math.max(0, Math.round(scrolled / stepLength)));
      setStep(current => (current === next ? current : next));
    });
  }, [trackId, stageId, count, isEnabled]);
  return step;
}

/**
 * Inside the pinned stage, one flick of the wheel or trackpad moves exactly
 * one step, however hard the flick, so a fast scroll cannot fly past the
 * papers. A flick counts as one until the wheel has been quiet for a moment,
 * which absorbs trackpad momentum. Scrolling up from the first step or down
 * from the last leaves the stage as normal; keyboard, scrollbar and touch
 * scrolling are left alone.
 */
export function useWheelSteps(trackId: string, stageId: string, count: number, isEnabled: boolean) {
  useEffect(() => {
    const track = document.getElementById(trackId);
    const stage = document.getElementById(stageId);
    if (!track || !stage || !isEnabled) return;
    const spacer = stage.nextElementSibling as HTMLElement | null;
    const QUIET_MS = 220;
    const MIN_STEP_MS = 520;
    let lastWheel = 0;
    let lastStep = 0;
    let isFlickUsed = false;

    const go = (top: number) =>
      window.scrollTo({top, behavior: prefersReducedMotion() ? 'instant' : 'smooth'});

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      const now = performance.now();
      if (now - lastWheel > QUIET_MS) isFlickUsed = false;
      lastWheel = now;

      const stepLength = Math.max(1, spacer?.offsetHeight ?? stage.offsetHeight);
      // Scroll position at which the stage pins: the track's top meets the
      // stage's sticky offset (the header height).
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const start = track.getBoundingClientRect().top + window.scrollY - stickyTop;
      const end = start + (count - 1) * stepLength;
      const y = window.scrollY;
      const down = event.deltaY > 0;
      const EDGE = 2;

      // Arriving from above or below: land on the first or last step.
      if (down && y < start - EDGE && y + event.deltaY >= start - EDGE) {
        event.preventDefault();
        isFlickUsed = true;
        lastStep = now;
        go(start);
        return;
      }
      if (!down && y > end + EDGE && y + event.deltaY <= end + EDGE) {
        event.preventDefault();
        isFlickUsed = true;
        lastStep = now;
        go(end);
        return;
      }
      if (y < start - EDGE || y > end + EDGE) return;

      const index = Math.round((y - start) / stepLength);
      // Leaving: up from the first step, down from the last.
      if ((!down && index <= 0 && y <= start + EDGE) || (down && index >= count - 1 && y >= end - EDGE)) {
        if (!isFlickUsed) return;
        event.preventDefault();
        return;
      }
      event.preventDefault();
      if (isFlickUsed || now - lastStep < MIN_STEP_MS) return;
      isFlickUsed = true;
      lastStep = now;
      const next = Math.min(count - 1, Math.max(0, index + (down ? 1 : -1)));
      go(start + next * stepLength);
    };

    window.addEventListener('wheel', onWheel, {passive: false});
    return () => window.removeEventListener('wheel', onWheel);
  }, [trackId, stageId, count, isEnabled]);
}
