import {useEffect, useRef} from 'react';

type Cell = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  rot: number;
  ecc: number;
  nx: number;
  ny: number;
  delay: number;
};

type Palette = {nucleus: string; cytoplasm: string; accent: string; onAccent: string; dark: boolean};

const SPACING = 44;
const MAX_CELLS = 320;
const LENS_RADIUS = 150;
const LABELS = ['nucleus', 'stroma', 'tumour', 'lymphocyte', 'epithelium'];

function resolveColour(el: HTMLElement, token: string) {
  el.style.color = `var(${token})`;
  return getComputedStyle(el).color;
}

function withAlpha(colour: string, alpha: number) {
  const match = colour.match(/[\d.]+/g);
  if (!match || match.length < 3) return colour;
  return `rgba(${match[0]}, ${match[1]}, ${match[2]}, ${alpha})`;
}

/**
 * Place inside an AspectRatio with fit="cover": it sizes the canvas to fill
 * the box, so this component needs no positioning styles of its own.
 *
 * A slowly drifting field of H&E-stained cells. Where the pointer moves, an
 * "AI segmentation" lens outlines and labels the cells beneath it; without a
 * pointer the lens wanders on its own. Pauses off screen and in background
 * tabs; draws one still frame when reduced motion is requested.
 */
export function TissueCanvas({
  mode,
  density = 1,
  hasLens = true,
  label = 'Animated illustration of stained tissue cells being outlined by a segmentation lens',
}: {
  mode: string;
  density?: number;
  hasLens?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: Cell[] = [];
    let palette: Palette;
    let raf = 0;
    let visible = true;
    let start = performance.now();
    let last = start;

    const pointer = {x: 0, y: 0, active: false, lastMove: 0};
    const lens = {x: 0, y: 0, strength: 0};

    const readPalette = () => {
      const nucleus = resolveColour(canvas, '--color-stain-nucleus');
      const cytoplasm = resolveColour(canvas, '--color-stain-cytoplasm');
      const accent = resolveColour(canvas, '--color-accent');
      const onAccent = resolveColour(canvas, '--color-on-accent');
      const text = resolveColour(canvas, '--color-text-primary');
      canvas.style.color = '';
      // Light body text means a dark page, whichever setting produced it.
      const channels = (text.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
      const dark = (channels[0] + channels[1] + channels[2]) / 3 > 140;
      palette = {nucleus, cytoplasm, accent, onAccent, dark};
    };

    const seed = () => {
      const count = Math.min(
        MAX_CELLS,
        Math.round(((width * height) / (SPACING * SPACING)) * density),
      );
      const cx = width * 0.72;
      const cy = height * 0.5;
      const reach = Math.hypot(width, height);
      cells = [];
      for (let i = 0; i < count; i++) {
        // Jittered grid gives an even, tissue-like packing.
        const cols = Math.max(1, Math.round(Math.sqrt((count * width) / height)));
        const col = i % cols;
        const row = Math.floor(i / cols);
        const rows = Math.ceil(count / cols);
        const x = ((col + 0.5 + (Math.random() - 0.5) * 0.9) / cols) * width;
        const y = ((row + 0.5 + (Math.random() - 0.5) * 0.9) / rows) * height;
        cells.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          r: SPACING * (0.42 + Math.random() * 0.22),
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI,
          ecc: 0.7 + Math.random() * 0.3,
          nx: (Math.random() - 0.5) * 6,
          ny: (Math.random() - 0.5) * 6,
          delay: (Math.hypot(x - cx, y - cy) / reach) * 1.1,
        });
      }
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      lens.x = width * 0.7;
      lens.y = height * 0.5;
      if (reduced) draw(performance.now(), 0);
    };

    const draw = (now: number, dt: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Lens target: the pointer, or a slow wander when nobody is pointing.
      const idle = !pointer.active || now - pointer.lastMove > 2600;
      const tx = idle ? width * (0.66 + 0.2 * Math.sin(t * 0.21)) : pointer.x;
      const ty = idle ? height * (0.5 + 0.28 * Math.sin(t * 0.33 + 1)) : pointer.y;
      const follow = reduced ? 1 : 1 - Math.pow(0.0015, dt);
      lens.x += (tx - lens.x) * follow;
      lens.y += (ty - lens.y) * follow;
      const targetStrength = hasLens ? 1 : 0;
      lens.strength += (targetStrength - lens.strength) * (reduced ? 1 : Math.min(1, dt * 3));

      const {nucleus, cytoplasm, accent, dark} = palette;
      const cytoFill = withAlpha(cytoplasm, dark ? 0.5 : 0.42);
      const nucFill = withAlpha(nucleus, dark ? 0.8 : 0.72);
      ctx.globalCompositeOperation = dark ? 'lighter' : 'multiply';

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        if (!reduced) {
          c.x += (c.vx + Math.sin(t * 0.4 + c.phase) * 3) * dt;
          c.y += (c.vy + Math.cos(t * 0.35 + c.phase) * 3) * dt;
          if (c.x < -SPACING) c.x += width + SPACING * 2;
          else if (c.x > width + SPACING) c.x -= width + SPACING * 2;
          if (c.y < -SPACING) c.y += height + SPACING * 2;
          else if (c.y > height + SPACING) c.y -= height + SPACING * 2;
        }
        const grow = reduced ? 1 : Math.min(1, Math.max(0, (t - c.delay) / 0.9));
        if (grow <= 0) continue;
        const ease = 1 - Math.pow(1 - grow, 3);
        const breathe = 1 + Math.sin(t * 0.8 + c.phase) * 0.03;
        const r = c.r * ease * breathe;

        ctx.fillStyle = cytoFill;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, r, r * c.ecc, c.rot, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = nucFill;
        ctx.beginPath();
        ctx.ellipse(c.x + c.nx, c.y + c.ny, r * 0.36, r * 0.3, c.rot + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      if (lens.strength < 0.01) return;

      // Segmentation lens: outline the cells under it and label the nearest.
      const lensAlpha = lens.strength;
      ctx.lineWidth = 1.25;
      let nearest = -1;
      let nearestDist = Infinity;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const d = Math.hypot(c.x - lens.x, c.y - lens.y);
        if (d > LENS_RADIUS) continue;
        const fade = (1 - d / LENS_RADIUS) * lensAlpha;
        ctx.strokeStyle = withAlpha(accent, 0.9 * fade);
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.r, c.r * c.ecc, c.rot, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(c.x + c.nx, c.y + c.ny, c.r * 0.36, c.r * 0.3, c.rot + 0.6, 0, Math.PI * 2);
        ctx.stroke();
        if (d < nearestDist) {
          nearestDist = d;
          nearest = i;
        }
      }

      ctx.strokeStyle = withAlpha(accent, 0.55 * lensAlpha);
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, LENS_RADIUS, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (nearest >= 0) {
        const c = cells[nearest];
        const side = c.r * 1.1;
        ctx.strokeStyle = withAlpha(accent, lensAlpha);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(c.x - side, c.y - side, side * 2, side * 2);
        const name = LABELS[nearest % LABELS.length];
        const score = (0.9 + ((nearest * 37) % 97) / 1000).toFixed(2);
        const text = `${name} · ${score}`;
        ctx.font = '600 11px "Figtree Variable", system-ui, sans-serif';
        const w = ctx.measureText(text).width + 12;
        const lx = Math.min(width - w - 4, c.x - side);
        const ly = Math.max(4, c.y - side - 20);
        ctx.fillStyle = withAlpha(accent, 0.92 * lensAlpha);
        ctx.fillRect(lx, ly, w, 18);
        ctx.fillStyle = withAlpha(palette.onAccent, lensAlpha);
        ctx.fillText(text, lx + 6, ly + 13);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (reduced || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      pointer.lastMove = performance.now();
      if (reduced && pointer.active) draw(performance.now(), 0);
    };
    const onLeave = () => {
      pointer.active = false;
    };

    readPalette();
    resize();
    start = performance.now();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(parent);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    visibility.observe(canvas);
    const onVisibility = () => run();
    document.addEventListener('visibilitychange', onVisibility);
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => {
      readPalette();
      if (reduced) draw(performance.now(), 0);
    };
    scheme.addEventListener('change', onScheme);
    parent.addEventListener('pointermove', onMove, {passive: true});
    parent.addEventListener('pointerleave', onLeave);
    run();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      scheme.removeEventListener('change', onScheme);
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
    };
  }, [mode, density, hasLens]);

  return (
    <canvas ref={ref} role="img" aria-label={label} />
  );
}
