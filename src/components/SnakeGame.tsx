import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';

import {useCallback, useEffect, useRef, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Layout, LayoutContent, VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Kbd} from '@astryxdesign/core/Kbd';
import {Switch} from '@astryxdesign/core/Switch';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon} from '@heroicons/react/24/outline';
import {themes, defaultThemeSlug} from '../astryx-themes';
import {PERSON} from '../data/site';
import {GRID, SnakeEngine, type Cell, type Direction, type Speed, type Status} from './snakeEngine';

const BEST_KEY = 'snake-best';
const MODE_KEY = 'colour-mode';
const SWIPE_PX = 24;

const KEYS: Record<string, Direction> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right',
  W: 'up', S: 'down', A: 'left', D: 'right',
};

const SPEEDS: {value: Speed; label: string}[] = [
  {value: 'relaxed', label: 'Relaxed'},
  {value: 'normal', label: 'Normal'},
  {value: 'fast', label: 'Fast'},
];

type Colours = {board: string; dot: string; snake: string; ended: string; food: string; veil: string};

// Theme colours are light-dark() pairs, which a custom property hands back
// unresolved; setting one as the canvas's own colour and reading it back
// gives the value for the scheme in force.
function readColours(el: HTMLElement): Colours {
  const read = (token: string) => {
    el.style.color = `var(${token})`;
    return getComputedStyle(el).color;
  };
  const colours = {
    board: read('--color-background-muted'),
    dot: read('--color-border'),
    snake: read('--color-accent'),
    ended: read('--color-text-secondary'),
    food: read('--color-snake-food'),
    veil: read('--color-background-body'),
  };
  el.style.color = '';
  return colours;
}

function loadBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

const bestKey = (speed: Speed, wrap: boolean) => `${speed}-${wrap ? 'wrap' : 'walls'}`;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - (1 - n) ** 3;

// The shortest way from a to b on the board, across the edge if walls wrap.
function delta(a: number, b: number, wrap: boolean) {
  const d = b - a;
  if (!wrap) return d;
  if (d > GRID / 2) return d - GRID;
  if (d < -GRID / 2) return d + GRID;
  return d;
}

/**
 * The snake as a line through cell centres, head first. The head slides from
 * its last cell to its new one and the tail end slides after it, while the
 * bends stay on cell centres, so turns keep clean corners mid-move. When
 * walls wrap, points are kept next to each other (a point may sit just off
 * the board), and the caller draws the line again one board over.
 */
function snakePath(game: SnakeEngine, t: number): Cell[] {
  const {body, previousTail, wrap} = game;
  const neck = body[1];
  const head = body[0];
  const points: Cell[] = [
    {x: neck.x + delta(neck.x, head.x, wrap) * t, y: neck.y + delta(neck.y, head.y, wrap) * t},
  ];
  for (let i = 1; i < body.length; i++) points.push({...body[i]});
  const tail = body[body.length - 1];
  points.push({
    x: previousTail.x + delta(previousTail.x, tail.x, wrap) * t,
    y: previousTail.y + delta(previousTail.y, tail.y, wrap) * t,
  });
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    points[i] = {x: prev.x + delta(prev.x, points[i].x, wrap), y: prev.y + delta(prev.y, points[i].y, wrap)};
  }
  return points;
}

type Mode = 'system' | 'light' | 'dark';

function useSavedMode(): Mode {
  const [mode, setMode] = useState<Mode>('system');
  useEffect(() => {
    try {
      const saved = localStorage.getItem(MODE_KEY);
      if (saved === 'light' || saved === 'dark') setMode(saved);
    } catch {
      // Storage unavailable: follow the system setting.
    }
  }, []);
  return mode;
}

export default function SnakeGame() {
  const mode = useSavedMode();
  const isTouch = useMediaQuery('(pointer: coarse)');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<SnakeEngine | null>(null);
  if (!gameRef.current) gameRef.current = new SnakeEngine();
  const lastTick = useRef(0);

  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState<Speed>('normal');
  const [wrap, setWrap] = useState(false);
  const [bests, setBests] = useState<Record<string, number>>({});
  const [isNewBest, setIsNewBest] = useState(false);
  const best = bests[bestKey(speed, wrap)] ?? 0;

  useEffect(() => setBests(loadBest()), []);

  const sync = useCallback(() => {
    const game = gameRef.current!;
    setStatus(game.status);
    setScore(game.score);
  }, []);

  const recordEnd = useCallback(() => {
    const game = gameRef.current!;
    const key = bestKey(game.speed, game.wrap);
    setBests(previous => {
      const beaten = game.score > (previous[key] ?? 0);
      setIsNewBest(beaten);
      if (!beaten) return previous;
      const next = {...previous, [key]: game.score};
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify(next));
      } catch {
        // The best score just won't persist.
      }
      return next;
    });
  }, []);

  const start = useCallback(() => {
    const game = gameRef.current!;
    const now = performance.now();
    if (game.status === 'over' || game.status === 'won') game.reset(now);
    if (game.status === 'ready') game.steer(game.direction);
    else game.resume();
    lastTick.current = now;
    setIsNewBest(false);
    sync();
  }, [sync]);

  const pause = useCallback(() => {
    gameRef.current!.pause();
    sync();
  }, [sync]);

  const restart = useCallback(() => {
    gameRef.current!.reset(performance.now());
    setIsNewBest(false);
    sync();
  }, [sync]);

  // The one action behind the big button, Space and a tap on the board.
  const primary = useCallback(() => {
    const current = gameRef.current!.status;
    if (current === 'running') pause();
    else start();
  }, [pause, start]);

  const steer = useCallback(
    (direction: Direction) => {
      const game = gameRef.current!;
      if (game.status === 'paused') start();
      else if (game.status === 'over' || game.status === 'won') return;
      const wasReady = game.status === 'ready';
      game.steer(direction);
      if (wasReady) {
        lastTick.current = performance.now();
        setIsNewBest(false);
        sync();
      }
    },
    [start, sync],
  );

  // Changing the speed or the walls starts a fresh game, so a best score
  // always belongs to one setting.
  const changeSpeed = (value: string) => {
    gameRef.current!.speed = value as Speed;
    setSpeed(value as Speed);
    restart();
  };
  const changeWrap = (value: boolean) => {
    gameRef.current!.wrap = value;
    setWrap(value);
    restart();
  };

  // Keyboard: arrows or WASD steer, Space starts and pauses, P pauses, R
  // restarts. Keys aimed at a control (the speed choice, a focused button)
  // are left to it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as Element | null;
      // Only controls that use these keys themselves keep them; a switch
      // has no use for arrows, so they still steer from there.
      const inControl = target?.closest?.('[role="radiogroup"], textarea, select, input:not([type="checkbox"])');
      const onButton = target?.closest?.('button, a');
      const direction = KEYS[event.key];
      if (direction) {
        if (inControl) return;
        event.preventDefault();
        steer(direction);
      } else if (event.key === ' ') {
        if (inControl || onButton) return;
        event.preventDefault();
        primary();
      } else if (event.key === 'p' || event.key === 'P' || event.key === 'Escape') {
        if (inControl) return;
        pause();
      } else if (event.key === 'r' || event.key === 'R') {
        if (inControl) return;
        restart();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [steer, primary, pause, restart]);

  // A control clicked with a mouse or a finger lets go of the focus, so the
  // next arrow steers the snake (rather than changing the speed) and Space
  // starts the game (rather than pressing the same button again). Clicks
  // made from the keyboard (detail 0) keep their focus.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.detail === 0) return;
      if (!(event.target as Element | null)?.closest?.('#snake-side')) return;
      window.setTimeout(() => (document.activeElement as HTMLElement | null)?.blur?.(), 0);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Leaving the tab or the window pauses the game.
  useEffect(() => {
    const away = () => {
      if (document.hidden || !document.hasFocus()) pause();
    };
    document.addEventListener('visibilitychange', away);
    window.addEventListener('blur', away);
    return () => {
      document.removeEventListener('visibilitychange', away);
      window.removeEventListener('blur', away);
    };
  }, [pause]);

  // Swipes on the board steer; a tap starts, pauses or plays again. A long
  // swipe can turn twice: each turn restarts the measure.
  const swipe = useRef<{x: number; y: number; moved: boolean} | null>(null);
  const onPointerDown = (event: React.PointerEvent) => {
    swipe.current = {x: event.clientX, y: event.clientY, moved: false};
    (event.target as Element).setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const from = swipe.current;
    if (!from) return;
    const dx = event.clientX - from.x;
    const dy = event.clientY - from.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) return;
    steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    swipe.current = {x: event.clientX, y: event.clientY, moved: true};
  };
  const onPointerUp = () => {
    if (swipe.current && !swipe.current.moved) primary();
    swipe.current = null;
  };

  // The loop: moves happen on a fixed beat, drawing happens every frame, and
  // the frames in between slide the snake from one cell to the next.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const game = gameRef.current!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    let colours = readColours(canvas);
    const recolour = () => {
      colours = readColours(canvas);
    };
    scheme.addEventListener('change', recolour);
    canvas.addEventListener('recolour', recolour);
    // The saved colour mode lands a frame after the first paint.
    const late = window.setTimeout(recolour, 50);

    let size = 0;
    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      size = canvas.clientWidth;
      canvas.width = Math.round(size * ratio);
      canvas.height = Math.round(size * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let frame = 0;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);

      if (game.status === 'running') {
        // Catch up at most a few moves after a stall, never a burst.
        let steps = 0;
        while (now - lastTick.current >= game.tickMs && steps < 3) {
          lastTick.current += game.tickMs;
          steps += 1;
          const result = game.tick(now);
          if (result === 'ate') setScore(game.score);
          if (result === 'died' || result === 'won') {
            sync();
            recordEnd();
            break;
          }
        }
        if (now - lastTick.current > game.tickMs) lastTick.current = now;
      }

      const still = calm.matches;
      const cell = size / GRID;
      const t = game.status === 'running' ? clamp01((now - lastTick.current) / game.tickMs) : 1;
      context.clearRect(0, 0, size, size);
      context.fillStyle = colours.board;
      context.fillRect(0, 0, size, size);

      // A faint dot on every cell centre, like a counting grid.
      context.fillStyle = colours.dot;
      const dot = Math.max(1, cell * 0.07);
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          context.beginPath();
          context.arc((x + 0.5) * cell, (y + 0.5) * cell, dot, 0, Math.PI * 2);
          context.fill();
        }
      }

      // Food grows in when it appears; once eaten, a ring opens and fades.
      if (game.status !== 'won') {
        const grow = still ? 1 : easeOut(clamp01((now - game.foodBornAt) / 220));
        context.fillStyle = colours.food;
        context.beginPath();
        context.arc((game.food.x + 0.5) * cell, (game.food.y + 0.5) * cell, cell * 0.3 * grow, 0, Math.PI * 2);
        context.fill();
      }
      const sinceEaten = (now - game.eatenAt) / 360;
      if (!still && sinceEaten >= 0 && sinceEaten < 1) {
        context.strokeStyle = colours.food;
        context.globalAlpha = 1 - sinceEaten;
        context.lineWidth = Math.max(1, cell * 0.08);
        context.beginPath();
        context.arc(
          (game.eatenCell.x + 0.5) * cell,
          (game.eatenCell.y + 0.5) * cell,
          cell * (0.3 + 0.6 * easeOut(sinceEaten)),
          0,
          Math.PI * 2,
        );
        context.stroke();
        context.globalAlpha = 1;
      }

      // The snake: one round-capped line, with a slightly fuller head. At
      // the end of a game it fades to grey.
      const points = snakePath(game, t);
      const ended = game.status === 'over' ? (still ? 1 : clamp01((now - game.endedAt) / 450)) : 0;
      const offsets = game.wrap ? [-GRID, 0, GRID] : [0];
      const stroke = (colour: string, alpha: number) => {
        if (alpha <= 0) return;
        context.globalAlpha = alpha;
        context.strokeStyle = colour;
        context.fillStyle = colour;
        context.lineWidth = cell * 0.58;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        for (const ox of offsets) {
          for (const oy of offsets) {
            context.beginPath();
            points.forEach((p, i) => {
              const px = (p.x + ox + 0.5) * cell;
              const py = (p.y + oy + 0.5) * cell;
              if (i === 0) context.moveTo(px, py);
              else context.lineTo(px, py);
            });
            context.stroke();
            context.beginPath();
            context.arc((points[0].x + ox + 0.5) * cell, (points[0].y + oy + 0.5) * cell, cell * 0.36, 0, Math.PI * 2);
            context.fill();
          }
        }
        context.globalAlpha = 1;
      };
      stroke(colours.snake, 1 - ended);
      stroke(colours.ended, ended);

      // Outside play the board steps back so the message over it reads.
      if (game.status !== 'running') {
        context.globalAlpha = game.status === 'ready' ? 0.35 : 0.6;
        context.fillStyle = colours.veil;
        context.fillRect(0, 0, size, size);
        context.globalAlpha = 1;
      }
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scheme.removeEventListener('change', recolour);
      canvas.removeEventListener('recolour', recolour);
      window.clearTimeout(late);
    };
  }, [sync, recordEnd]);

  // Colours change with the saved mode too.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const id = requestAnimationFrame(() => canvas.dispatchEvent(new Event('recolour')));
    return () => cancelAnimationFrame(id);
  }, [mode]);

  const tapOr = (tap: string, key: string) => (isTouch ? tap : key);
  const message: Record<Status, {title: string; hint: string} | null> = {
    ready: {title: 'Ready when you are', hint: tapOr('Tap or swipe to start', 'Press an arrow key or Space to start')},
    running: null,
    paused: {title: 'Paused', hint: tapOr('Tap to carry on', 'Press Space to carry on')},
    over: {
      title: `${score} ${score === 1 ? 'point' : 'points'}`,
      hint: isNewBest ? `A new best. ${tapOr('Tap', 'Press Space')} to play again` : tapOr('Tap to play again', 'Press Space to play again'),
    },
    won: {title: 'You filled the board', hint: tapOr('Tap to play again', 'Press Space to play again')},
  };
  const shown = message[status];
  const primaryLabel = {ready: 'Start', running: 'Pause', paused: 'Resume', over: 'Play again', won: 'Play again'}[status];

  const pad = (direction: Direction, icon: typeof ArrowUpIcon) => (
    <Button
      label={`Move ${direction}`}
      isIconOnly
      size="lg"
      icon={<Icon icon={icon} size="sm" />}
      onClick={() => steer(direction)}
    />
  );

  // Score and best: beside the board on wide screens, above it on narrow
  // ones, so they stay in sight while playing.
  const scores = (
    <>
      <VStack gap={0}>
        <Text type="supporting" color="secondary">
          Score
        </Text>
        <Text type="display-3" hasTabularNumbers>
          {score}
        </Text>
      </VStack>
      <VStack gap={0}>
        <Text type="supporting" color="secondary">
          {`Best at ${speed}${wrap ? ', wrapping' : ''}`}
        </Text>
        <Text type="display-3" color="secondary" hasTabularNumbers>
          {best}
        </Text>
      </VStack>
    </>
  );

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <AppShell height="auto" variant="surface">
        <Layout
          height="auto"
          contentWidth={1040}
          content={
            <LayoutContent padding={6}>
              <VStack gap={6} paddingBlock={4}>
                <VStack gap={2}>
                  <Link href="/" type="supporting" color="secondary">
                    {`← ${PERSON.name}`}
                  </Link>
                  <Heading level={1} type="display-2">
                    Snake
                  </Heading>
                  <Text type="large" color="secondary" as="p" display="block">
                    A small break from reading. Steer the line to each dot; it grows with every one and slowly
                    picks up speed.
                  </Text>
                </VStack>

                <VStack gap={8} id="snake-play">
                  <VStack gap={4} id="snake-column">
                    <HStack gap={10} id="snake-score-top">
                      {scores}
                    </HStack>
                    <AspectRatio ratio={1}>
                      <VStack width="100%" height="100%" id="snake-board">
                        <canvas
                          ref={canvasRef}
                          aria-hidden
                          onPointerDown={onPointerDown}
                          onPointerMove={onPointerMove}
                          onPointerUp={onPointerUp}
                          onPointerCancel={() => (swipe.current = null)}
                        />
                        {shown && (
                          <VStack gap={1} hAlign="center" vAlign="center" padding={6} id="snake-message">
                            <Heading level={2} type="display-3">
                              {shown.title}
                            </Heading>
                            <Text color="secondary">{shown.hint}</Text>
                          </VStack>
                        )}
                      </VStack>
                    </AspectRatio>
                    <VisuallyHidden role="status" aria-live="polite">
                      {shown ? `${shown.title}. ${shown.hint}.` : 'Playing'}
                    </VisuallyHidden>

                    <VStack gap={1} hAlign="center" id="snake-pad">
                      {pad('up', ArrowUpIcon)}
                      <HStack gap={1}>
                        {pad('left', ArrowLeftIcon)}
                        {pad('down', ArrowDownIcon)}
                        {pad('right', ArrowRightIcon)}
                      </HStack>
                    </VStack>
                  </VStack>

                  <VStack gap={6} id="snake-side">
                    <HStack gap={10} id="snake-score-side">
                      {scores}
                    </HStack>

                    <HStack gap={2} wrap="wrap" vAlign="center">
                      <Button label={primaryLabel} variant="primary" onClick={primary} />
                      <Button label="Restart" onClick={restart} isDisabled={status === 'ready'} />
                    </HStack>

                    <VStack gap={4} hAlign="start">
                      <VStack gap={2} hAlign="start">
                        <Text type="supporting" color="secondary">
                          Speed
                        </Text>
                        <SegmentedControl label="Speed" value={speed} onChange={changeSpeed} size="sm">
                          {SPEEDS.map(option => (
                            <SegmentedControlItem key={option.value} value={option.value} label={option.label} />
                          ))}
                        </SegmentedControl>
                      </VStack>
                      <Switch label="Wrap round the edges" value={wrap} onChange={changeWrap} size="sm" />
                      <Text type="supporting" color="secondary">
                        Changing either starts a new game.
                      </Text>
                    </VStack>

                    <VStack gap={2} id="snake-keys">
                      <Text type="supporting" color="secondary">
                        <Kbd keys="up" /> <Kbd keys="down" /> <Kbd keys="left" /> <Kbd keys="right" /> or WASD to
                        steer
                      </Text>
                      <Text type="supporting" color="secondary">
                        <Kbd keys="Space" /> start and pause
                      </Text>
                      <Text type="supporting" color="secondary">
                        <Kbd keys="R" /> restart
                      </Text>
                    </VStack>
                  </VStack>
                </VStack>
              </VStack>
            </LayoutContent>
          }
        />
      </AppShell>
    </Theme>
  );
}
