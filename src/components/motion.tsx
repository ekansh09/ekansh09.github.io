import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  type ReactNode,
} from 'react';
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {HStack, StackItem, VStack} from '@astryxdesign/core/Layout';

// Astryx layout primitives as Motion components, so animated parts are still
// built from design-system components rather than raw elements.
export const MotionStack = m.create(VStack);
export const MotionRow = m.create(HStack);
export const MotionItem = m.create(StackItem);

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const SPRING_SOFT = {type: 'spring', stiffness: 320, damping: 30, mass: 0.8} as const;

// useLayoutEffect warns during server rendering; effects are enough there.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function MotionRoot({children}: {children: ReactNode}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/**
 * The reader's reduced-motion setting, read after hydration so the server
 * HTML and the first client render always match.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

type InViewMargin = NonNullable<Parameters<typeof useInView>[1]>['margin'];

/**
 * Whether content has come into view, for scroll-triggered entrances.
 *
 * The page is prerendered and hydrated later, so content must never start
 * hidden in the HTML. After hydration, only content still below the fold is
 * hidden (off screen, so nothing flickers) and then shown on scroll.
 */
export function useEntrance(
  ref: RefObject<HTMLElement | null>,
  margin: InViewMargin = '0px 0px -10% 0px',
) {
  const [isBelowFold, setIsBelowFold] = useState(false);
  const inView = useInView(ref, {once: true, margin});
  useIsoLayoutEffect(() => {
    const element = ref.current;
    if (element && element.getBoundingClientRect().top > window.innerHeight) setIsBelowFold(true);
  }, []);
  return {shown: !isBelowFold || inView};
}

/** Fades and lifts its content in when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  gap,
  height,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
} & Omit<ComponentProps<typeof MotionStack>, 'children'>) {
  const ref = useRef<HTMLElement>(null);
  const {shown} = useEntrance(ref);
  return (
    <MotionStack
      ref={ref}
      gap={gap}
      height={height}
      initial={false}
      animate={shown ? {opacity: 1, y: 0} : {opacity: 0, y}}
      transition={shown ? {duration: 0.7, ease: EASE_OUT, delay} : {duration: 0}}
      {...rest}>
      {children}
    </MotionStack>
  );
}

/** Lifts on hover and settles back on a soft spring. */
export function Lift({
  children,
  ...rest
}: {children: ReactNode} & Omit<ComponentProps<typeof MotionStack>, 'children'>) {
  return (
    <MotionStack whileHover={{y: -6}} transition={SPRING_SOFT} height="100%" {...rest}>
      {children}
    </MotionStack>
  );
}

/**
 * Tilts its content towards a mouse pointer in 3D, and settles back on leave.
 * Touch and pen are ignored, and so is everything under reduced motion.
 */
export function Tilt({children, max = 5}: {children: ReactNode; max?: number}) {
  const reduced = usePrefersReducedMotion();
  const spring = {stiffness: 180, damping: 18, mass: 0.6};
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const onMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <MotionStack
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{rotateX, rotateY, transformPerspective: 1000}}>
      {children}
    </MotionStack>
  );
}

/**
 * As the hero scrolls away it drifts up a little and dims, handing focus to
 * the next section. Returns a ref and the style for the hero's stack.
 */
export function useHeroFade() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start start', 'end start']});
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0.25]);
  return {ref, style: {y, opacity}};
}

// Structural styles for the reading-progress hairline: a fixed bar can only
// be placed with positioning, which no Astryx prop expresses.
const progressStyle = {
  position: 'fixed',
  insetInline: 0,
  top: 0,
  height: 3,
  background: 'var(--color-accent)',
  transformOrigin: '0 50%',
  zIndex: 60,
  pointerEvents: 'none',
} as const;

/** A thin accent bar along the top of the window that fills as you read. */
export function ScrollProgress() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {stiffness: 260, damping: 40, restDelta: 0.001});
  return <MotionStack aria-hidden style={{...progressStyle, scaleX}} />;
}

/**
 * The id of the section heading the reader is currently in: the last one
 * whose top has passed a line a third of the way down the window.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.34;
      let current: string | null = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the last section is current even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1] ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);
  return active;
}

// The marquee window clips its track and fades both edges; there is no
// Astryx prop for a mask, so these two declarations stay inline.
const marqueeWindow = {
  overflow: 'hidden',
  maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
  WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
} as const;

/**
 * An endless row of items that drifts sideways and pauses under the pointer.
 * With reduced motion it is an ordinary wrapping row.
 */
export function Marquee({
  items,
  render,
  speed = 36,
  isReversed = false,
  isDecorative = false,
  label,
}: {
  items: readonly string[];
  render: (item: string) => ReactNode;
  speed?: number;
  isReversed?: boolean;
  /** A second, echoing row: hidden from assistive tech and from reduced motion. */
  isDecorative?: boolean;
  label: string;
}) {
  const reduced = usePrefersReducedMotion();
  const windowRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const half = useRef(0);
  const paused = useRef(false);
  const x = useMotionValue(0);
  const inView = useInView(windowRef);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // One loop is the distance from the first copy to the second, gap included.
    const observer = new ResizeObserver(() => {
      const second = track.children[1] as HTMLElement | undefined;
      half.current = second ? second.offsetLeft : 0;
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [reduced]);

  useAnimationFrame((_, delta) => {
    if (reduced || paused.current || !inView || !half.current) return;
    const step = (speed * Math.min(delta, 64)) / 1000;
    let next = x.get() + (isReversed ? step : -step);
    if (next <= -half.current) next += half.current;
    if (next > 0) next -= half.current;
    x.set(next);
  });

  if (reduced) {
    if (isDecorative) return null;
    return (
      <HStack gap={2} wrap="wrap" role="list" aria-label={label}>
        {items.map(item => (
          <StackItem key={item} role="listitem">
            {render(item)}
          </StackItem>
        ))}
      </HStack>
    );
  }

  return (
    <VStack
      ref={windowRef}
      style={marqueeWindow}
      aria-hidden={isDecorative || undefined}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}>
      <MotionRow ref={trackRef} gap={2} wrap="nowrap" style={{x, width: 'max-content'}}>
        <HStack
          gap={2}
          wrap="nowrap"
          role={isDecorative ? undefined : 'list'}
          aria-label={isDecorative ? undefined : label}>
          {items.map(item => (
            <StackItem key={item} role={isDecorative ? undefined : 'listitem'}>
              {render(item)}
            </StackItem>
          ))}
        </HStack>
        <HStack gap={2} wrap="nowrap" aria-hidden>
          {items.map(item => (
            <StackItem key={item}>{render(item)}</StackItem>
          ))}
        </HStack>
      </MotionRow>
    </VStack>
  );
}
