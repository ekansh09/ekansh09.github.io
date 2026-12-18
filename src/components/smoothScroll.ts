import {useEffect} from 'react';
import Lenis from 'lenis';
import type {VirtualScrollData} from 'lenis';

// One eased scroll for the whole page. Wheel and trackpad input glides to its
// target instead of jumping, in-page links travel the same way, and touch
// scrolling stays native. Lenis turns smoothing off by itself for anyone who
// prefers reduced motion.

let lenis: Lenis | null = null;

// A section can ask for wheel input to be eased while the reader is inside it.
// The zone is a range of scroll positions. Wheel travel inside it is slowed
// and held under a top speed, measured against where the scroll is heading,
// not where it is, so a hard flick from outside cannot carry the target deep
// into the zone before the brake applies.
type Zone = {from: number; to: number; speed: number; maxRate: number; onWheel: (direction: number) => void};
const zones = new Set<() => Zone>();
let lastWheel = 0;

function slowDown(data: VirtualScrollData) {
  // While a dialog is open (the contact form, the phone menu) the page under
  // it holds still; without this the wheel input would be saved up and the
  // page would jump once the dialog closed.
  if (document.querySelector('dialog[open]')) return false;
  if (data.event.type !== 'wheel' || !lenis) return true;
  const now = performance.now();
  // Time since the previous wheel event, which sets how far this one may go.
  const dt = Math.min(120, Math.max(8, now - lastWheel));
  lastWheel = now;
  const target = lenis.targetScroll;
  const d = data.deltaY;
  if (d === 0) return true;
  for (const read of zones) {
    const {from, to, speed, maxRate, onWheel} = read();
    const isInside = target >= from && target <= to;
    // Distance still to cover before this event reaches the zone, if outside.
    const before = d > 0 ? from - target : target - to;
    if (!isInside && (before < 0 || before >= Math.abs(d))) continue;
    onWheel(Math.sign(d));
    const lead = isInside ? 0 : before;
    const braked = Math.min(maxRate * dt, (Math.abs(d) - lead) * speed);
    data.deltaY = Math.sign(d) * (lead + braked);
    break;
  }
  return true;
}

/** The page's smooth scroll, created on first use. */
export function getLenis() {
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
      virtualScroll: slowDown,
    });
  }
  return lenis;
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

/**
 * While the reader is inside the pinned track, wheel scrolling runs slower and
 * under a top speed, so even a hard flick glides through the papers one after
 * another instead of flying past them. When the wheel goes quiet between two
 * papers, the page settles on the next one in the direction of travel, or
 * back if the reader barely moved. Nothing settles outside the track, so
 * leaving it is never held back.
 */
export function usePinnedGlide(trackId: string, stageId: string, count: number, isEnabled: boolean) {
  useEffect(() => {
    const track = document.getElementById(trackId);
    const stage = document.getElementById(stageId);
    if (!track || !stage || !isEnabled) return;
    const instance = getLenis();
    const spacer = stage.nextElementSibling as HTMLElement | null;
    const QUIET_MS = 180;
    let start = 0;
    let end = 0;
    let stepLength = 1;
    let timer = 0;

    const measure = () => {
      stepLength = Math.max(1, spacer?.offsetHeight ?? stage.offsetHeight);
      // The scroll position at which the stage pins: the track's top meets the
      // stage's sticky offset (the header height).
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      start = track.getBoundingClientRect().top + window.scrollY - stickyTop;
      end = start + (count - 1) * stepLength;
    };

    // Once the wheel goes quiet, finish the move: on to the next paper in the
    // direction of travel if the reader went a fifth of the way there, back
    // to the paper they were on if not.
    let direction = 1;
    const settle = () => {
      const target = instance.targetScroll;
      if (target <= start + 1 || target >= end - 1) return;
      const progress = (target - start) / stepLength;
      const index = direction > 0 ? Math.floor(progress + 0.8) : Math.ceil(progress - 0.8);
      const next = start + Math.min(count - 1, Math.max(0, index)) * stepLength;
      if (Math.abs(next - target) > 1) instance.scrollTo(next, {duration: 0.45});
    };

    // A little under full speed, and never faster than about 1.7px per millisecond.
    const zone = () => ({
      from: start,
      to: end,
      speed: 0.85,
      maxRate: 1.7,
      onWheel: (towards: number) => {
        direction = towards;
        window.clearTimeout(timer);
        timer = window.setTimeout(settle, QUIET_MS);
      },
    });
    zones.add(zone);

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measure);
      zones.delete(zone);
    };
  }, [trackId, stageId, count, isEnabled]);
}
