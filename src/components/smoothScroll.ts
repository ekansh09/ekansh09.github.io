import {useEffect} from 'react';
import Lenis from 'lenis';

// One eased scroll for the whole page. Wheel and trackpad input glides to its
// target instead of jumping, in-page links travel the same way, and touch
// scrolling stays native. Lenis turns smoothing off by itself for anyone who
// prefers reduced motion.

let lenis: Lenis | null = null;

/** The page's smooth scroll, created on first use. */
function getLenis() {
  if (!lenis) {
    lenis = new Lenis({
      autoRaf: true,
      // How much of the remaining distance each frame covers: high enough
      // that the page keeps up with the hand, with only a short ease at the end.
      lerp: 0.16,
      anchors: true,
      stopInertiaOnNavigate: true,
      // Dialogs (the contact form, the phone menu) and any inner scroller
      // keep their own native scrolling.
      allowNestedScroll: true,
      prevent: node => node.nodeName === 'DIALOG',
      // While a dialog is open the page under it holds still; without this
      // the wheel input would be saved up and the page would jump once the
      // dialog closed.
      virtualScroll: () => !document.querySelector('dialog[open]'),
    });
  }
  return lenis;
}

/**
 * Glides the page to a scroll position, then calls `onDone`. Instant for
 * anyone who prefers reduced motion (Lenis handles that itself).
 */
export function scrollPageTo(top: number, onDone?: () => void) {
  if (lenis) {
    lenis.scrollTo(top, {duration: 0.8, onComplete: () => onDone?.()});
    return;
  }
  window.scrollTo({top});
  onDone?.();
}

export function useSmoothScroll() {
  useEffect(() => {
    const instance = getLenis();
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);
}
