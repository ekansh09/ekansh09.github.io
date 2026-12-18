// The rules of the snake game, kept apart from drawing and input so they can
// be read (and tested) on their own. The board is a square grid of cells; the
// snake is a list of cells, head first.

export type Cell = {x: number; y: number};
export type Direction = 'up' | 'down' | 'left' | 'right';
export type Status = 'ready' | 'running' | 'paused' | 'over' | 'won';
export type Speed = 'relaxed' | 'normal' | 'fast';

export const GRID = 20;

const STEP: Record<Direction, Cell> = {
  up: {x: 0, y: -1},
  down: {x: 0, y: 1},
  left: {x: -1, y: 0},
  right: {x: 1, y: 0},
};
const OPPOSITE: Record<Direction, Direction> = {up: 'down', down: 'up', left: 'right', right: 'left'};

// Milliseconds per move at the start, and how far the game may speed up as
// the snake grows (it never gets faster than 60% of the start).
const BASE_MS: Record<Speed, number> = {relaxed: 150, normal: 115, fast: 85};
const SPEED_UP_PER_POINT = 1.2;
const FASTEST = 0.6;

const sameCell = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;

export class SnakeEngine {
  body: Cell[] = [];
  /** The body before the last move, for drawing in-between frames. */
  previousTail: Cell = {x: 0, y: 0};
  direction: Direction = 'right';
  food: Cell = {x: 0, y: 0};
  score = 0;
  status: Status = 'ready';
  wrap = false;
  speed: Speed = 'normal';
  /** When the food last appeared and when it was last eaten (ms clock). */
  foodBornAt = 0;
  eatenAt = -Infinity;
  eatenCell: Cell = {x: 0, y: 0};
  endedAt = -Infinity;
  private queue: Direction[] = [];
  private random: () => number;

  constructor(random: () => number = Math.random) {
    this.random = random;
    this.reset(0);
  }

  reset(now: number) {
    // Start low on the board, clear of the message in its middle.
    const row = Math.floor(GRID * 0.72);
    this.body = [3, 2, 1, 0].map(i => ({x: Math.floor(GRID / 2) - 4 + i, y: row}));
    this.previousTail = {...this.body[this.body.length - 1]};
    this.direction = 'right';
    this.queue = [];
    this.score = 0;
    this.status = 'ready';
    this.endedAt = -Infinity;
    this.eatenAt = -Infinity;
    this.placeFood(now);
  }

  get tickMs() {
    const base = BASE_MS[this.speed];
    return Math.max(base * FASTEST, base - this.score * SPEED_UP_PER_POINT);
  }

  /**
   * Ask the snake to turn. Up to two turns wait in line, so a quick
   * "up, then left" between two moves is not lost; a turn straight back
   * into the neck is ignored. Before the first move any direction starts
   * the game, the snake turning round if it has to.
   */
  steer(next: Direction): boolean {
    if (this.status === 'ready') {
      if (next === OPPOSITE[this.direction]) {
        this.body.reverse();
        this.previousTail = {...this.body[this.body.length - 1]};
      }
      this.direction = next;
      this.status = 'running';
      return true;
    }
    if (this.status !== 'running') return false;
    const last = this.queue.length ? this.queue[this.queue.length - 1] : this.direction;
    if (next === last || next === OPPOSITE[last] || this.queue.length >= 2) return false;
    this.queue.push(next);
    return true;
  }

  /** Move one cell. Returns what happened, for sound-free feedback. */
  tick(now: number): 'moved' | 'ate' | 'died' | 'won' {
    const turn = this.queue.shift();
    if (turn) this.direction = turn;
    const step = STEP[this.direction];
    const head = this.body[0];
    let next = {x: head.x + step.x, y: head.y + step.y};

    if (this.wrap) {
      next = {x: (next.x + GRID) % GRID, y: (next.y + GRID) % GRID};
    } else if (next.x < 0 || next.y < 0 || next.x >= GRID || next.y >= GRID) {
      return this.end(now);
    }

    const eats = sameCell(next, this.food);
    // The tail moves out of the way this turn unless the snake is growing,
    // so the head may follow it into that cell.
    const blocking = eats ? this.body : this.body.slice(0, -1);
    if (blocking.some(cell => sameCell(cell, next))) return this.end(now);

    this.previousTail = {...this.body[this.body.length - 1]};
    this.body.unshift(next);
    if (!eats) {
      this.body.pop();
      return 'moved';
    }

    this.score += 1;
    this.eatenAt = now;
    this.eatenCell = next;
    if (this.body.length === GRID * GRID) {
      this.status = 'won';
      this.endedAt = now;
      return 'won';
    }
    this.placeFood(now);
    return 'ate';
  }

  pause() {
    if (this.status === 'running') this.status = 'paused';
  }

  resume() {
    if (this.status === 'paused') this.status = 'running';
  }

  private end(now: number) {
    this.status = 'over';
    this.endedAt = now;
    this.queue = [];
    return 'died' as const;
  }

  private placeFood(now: number) {
    const taken = new Set(this.body.map(cell => cell.y * GRID + cell.x));
    const free: number[] = [];
    for (let i = 0; i < GRID * GRID; i++) if (!taken.has(i)) free.push(i);
    const pick = free[Math.floor(this.random() * free.length)];
    this.food = {x: pick % GRID, y: Math.floor(pick / GRID)};
    this.foodBornAt = now;
  }
}
