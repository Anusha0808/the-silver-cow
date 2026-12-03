import { useEffect, useRef, useState } from "react";
import {
  diagonalCells,
  isAwesomee,
  isCorner,
  moveCells,
  randomBoard,
  solve,
  type Board,
  type Cell,
  type Move,
} from "@/lib/noughts";

const K = 2;
const N = 2 * K + 1;
const START_SEED = 6; // a board whose fastest fix takes 6 moves
const GREY_MS = 250; // the moving ring or diagonal turns grey first
const SLIDE_MS = 600; // then its pieces slide to their new squares
const SETTLE_MS = 200; // then the grey fades
const MOVE_MS = GREY_MS + SLIDE_MS + SETTLE_MS;
const PAUSE_MS = 350; // gap between moves of the fastest fix
const SYMBOL = { O: "⭕", X: "❌" } as const;
const DIAGONALS = [1, 2, 3, 4] as const;
const ARROW = { 1: "↘", 2: "↙", 3: "↖", 4: "↗" } as const;

const onDiagonal = new Set(
  DIAGONALS.flatMap((d) => diagonalCells(d, K).map(([x, y]) => `${x},${y}`)),
);

/** A piece on the board. The id stays with the piece as it moves, so it can slide. */
type Token = { id: number; symbol: Cell; x: number; y: number };

function toTokens(board: Board): Token[] {
  return board.flatMap((row, r) =>
    row
      .map((symbol, c) => ({ id: r * N + c, symbol, x: c - K, y: r - K }))
      .filter((t) => t.x !== 0 || t.y !== 0),
  );
}

function toBoard(tokens: Token[]): Board {
  const board: Board = Array.from({ length: N }, () => Array<Cell>(N).fill("O"));
  for (const t of tokens) board[t.y + K]![t.x + K] = t.symbol;
  return board;
}

/** Each piece on the move's path goes to the next square of the path (the last wraps to the first). */
function moveTokens(tokens: Token[], move: Move): Token[] {
  const path = moveCells(move, K);
  const next = new Map(path.map(([x, y], j) => [`${x},${y}`, path[(j + 1) % path.length]!]));
  return tokens.map((t) => {
    const to = next.get(`${t.x},${t.y}`);
    return to ? { ...t, x: to[0], y: to[1] } : t;
  });
}

/** Next seed from `seed` whose board needs at least 4 moves, so "new board" is never trivial. */
function nextGoodSeed(seed: number): number {
  let s = seed;
  for (let tries = 0; tries < 50; tries++) {
    s = (s * 48271 + 1) % 2147483647;
    if ((solve(randomBoard(K, s)) ?? []).length >= 4) return s;
  }
  return s;
}

const describe = (move: Move) =>
  move.kind === "layer" ? `spin ring ${move.i} ↻` : `slide diagonal ${ARROW[move.d]}`;

const pct = (n: number) => `${(n * 100) / N}%`;

/**
 * A 5 × 5 playground for the puzzle. Each move greys out the ring or diagonal that moves,
 * then slides its pieces to their new squares, like turning it by hand. "Show the fastest
 * fix" finds the shortest solution by search and plays it the same way.
 */
export function NoughtsBoard() {
  const [seed, setSeed] = useState(START_SEED);
  const [start, setStart] = useState<Board>(() => randomBoard(K, START_SEED));
  const [tokens, setTokens] = useState<Token[]>(() => toTokens(start));
  const [moves, setMoves] = useState(0);
  const [plan, setPlan] = useState<Move[] | null>(null);
  const [step, setStep] = useState(0); // how many moves of the plan have been played
  const [moving, setMoving] = useState<Move | null>(null);
  const timers = useRef<number[]>([]);

  const board = toBoard(tokens);
  const done = isAwesomee(board);
  const busy = moving !== null;
  const playing = plan !== null && step < plan.length;
  const grey = new Set(moving ? moveCells(moving, K).map(([x, y]) => `${x},${y}`) : []);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  /** Grey out, slide, settle. Calls `after` once the move has finished. */
  const animate = (move: Move, after?: () => void) => {
    setMoving(move);
    timers.current.push(
      window.setTimeout(() => setTokens((ts) => moveTokens(ts, move)), GREY_MS),
      window.setTimeout(() => {
        setMoving(null);
        setMoves((m) => m + 1);
        after?.();
      }, MOVE_MS),
    );
  };

  // Play the fastest fix one move at a time.
  useEffect(() => {
    if (!plan || step >= plan.length || busy) return;
    const t = window.setTimeout(() => animate(plan[step]!, () => setStep((s) => s + 1)), PAUSE_MS);
    timers.current.push(t);
    return () => window.clearTimeout(t);
  }, [plan, step, busy]);

  const play = (move: Move) => {
    if (done || busy || playing) return;
    setPlan(null);
    animate(move);
  };
  const reset = (board: Board) => {
    clearTimers();
    setMoving(null);
    setTokens(toTokens(board));
    setMoves(0);
    setPlan(null);
    setStep(0);
  };
  const load = (nextSeed: number) => {
    const next = randomBoard(K, nextSeed);
    setSeed(nextSeed);
    setStart(next);
    reset(next);
  };
  const showFix = () => {
    // Solve from the starting position so the count is the true minimum for this board.
    reset(start);
    setPlan(solve(start) ?? []);
  };

  const button =
    "rounded border border-primary px-3 py-1.5 font-mono text-sm hover:bg-primary hover:text-primary-foreground disabled:opacity-40";

  return (
    <div className="mt-6 rounded-lg border border-border bg-background p-4">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className="relative mx-auto aspect-square w-full max-w-[15rem] shrink-0 overflow-hidden rounded border border-border"
          role="img"
          aria-label={`5 by 5 board, ${done ? "AWESOMEE" : "not yet AWESOMEE"}`}
        >
          {/* Squares */}
          {Array.from({ length: N * N }, (_, idx) => {
            const x = (idx % N) - K;
            const y = Math.floor(idx / N) - K;
            const key = `${x},${y}`;
            return (
              <div
                key={key}
                className={`absolute border border-border transition-colors duration-200 ${
                  grey.has(key)
                    ? "bg-neutral-400/60"
                    : onDiagonal.has(key)
                      ? "bg-secondary"
                      : "bg-card"
                } ${isCorner(x, y) ? "outline outline-2 -outline-offset-2 outline-primary" : ""}`}
                style={{ left: pct(x + K), top: pct(y + K), width: pct(1), height: pct(1) }}
              >
                {x === 0 && y === 0 && (
                  <span className="flex h-full items-center justify-center font-mono text-[10px] text-muted-foreground">
                    pivot
                  </span>
                )}
              </div>
            );
          })}
          {/* Pieces, which slide between squares */}
          {tokens.map((t) => (
            <div
              key={t.id}
              aria-hidden
              className={`pointer-events-none absolute flex items-center justify-center text-xl ease-in-out motion-reduce:transition-none ${
                grey.has(`${t.x},${t.y}`) ? "scale-90 opacity-80" : ""
              }`}
              style={{
                left: pct(t.x + K),
                top: pct(t.y + K),
                width: pct(1),
                height: pct(1),
                transitionProperty: "left, top, scale, opacity",
                transitionDuration: `${SLIDE_MS}ms, ${SLIDE_MS}ms, 200ms, 200ms`,
              }}
            >
              {SYMBOL[t.symbol]}
            </div>
          ))}
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider">spin a ring ↻</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {[1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  disabled={done || busy || playing}
                  onClick={() => play({ kind: "layer", i })}
                  className={button}
                >
                  ring {i}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider">
              slide a diagonal inwards
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {DIAGONALS.map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={done || busy || playing}
                  onClick={() => play({ kind: "diagonal", d })}
                  className={button}
                >
                  {ARROW[d]}
                </button>
              ))}
            </div>
          </div>
          <p className="font-mono text-sm" aria-live="polite">
            {done && !busy ? (
              <strong className="text-primary">
                AWESOMEE in {moves} {moves === 1 ? "move" : "moves"}!
                {plan ? " That's the fewest possible for this board." : " Can you do it in fewer?"}
              </strong>
            ) : playing ? (
              `showing the fastest fix: move ${step + 1} of ${plan!.length}`
            ) : (
              `moves: ${moves}`
            )}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
            <button
              type="button"
              onClick={showFix}
              disabled={playing}
              className="font-semibold text-primary hover:underline disabled:opacity-40"
            >
              ▶ show the fastest fix
            </button>
            <button
              type="button"
              onClick={() => load(seed)}
              className="text-primary hover:underline"
            >
              ↺ restart this board
            </button>
            <button
              type="button"
              onClick={() => load(nextGoodSeed(seed))}
              className="text-primary hover:underline"
            >
              new board
            </button>
          </div>
          {plan && plan.length > 0 && (
            <ol className="space-y-0.5 font-mono text-xs">
              {plan.map((move, i) => (
                <li
                  key={i}
                  className={
                    i < step
                      ? "text-muted-foreground line-through"
                      : i === step
                        ? "font-semibold text-primary"
                        : ""
                  }
                >
                  {i + 1}. {describe(move)}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
