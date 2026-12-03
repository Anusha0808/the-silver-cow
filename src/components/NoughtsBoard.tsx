import { useEffect, useRef, useState } from "react";
import {
  applyMove,
  diagonalCells,
  isAwesomee,
  isCorner,
  moveCells,
  randomBoard,
  solve,
  type Board,
  type Move,
} from "@/lib/noughts";

const K = 2;
const START_SEED = 6; // a board whose fastest fix takes 6 moves
const STEP_MS = 900;
const SYMBOL = { O: "⭕", X: "❌" } as const;
const DIAGONALS = [1, 2, 3, 4] as const;
const SUB = { 1: "₁", 2: "₂", 3: "₃", 4: "₄" } as const;
const ARROW = { 1: "↘", 2: "↙", 3: "↖", 4: "↗" } as const;

const onDiagonal = new Set(
  DIAGONALS.flatMap((d) => diagonalCells(d, K).map(([x, y]) => `${x},${y}`)),
);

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
  move.kind === "layer" ? `rotate layer ${move.i} ↻` : `shift D${SUB[move.d]} ${ARROW[move.d]}`;

/**
 * A 5 × 5 playground for the puzzle. Visitors play with the two moves, or ask for the
 * fastest fix, which is found by search and animated one move at a time.
 */
export function NoughtsBoard() {
  const [seed, setSeed] = useState(START_SEED);
  const [start, setStart] = useState<Board>(() => randomBoard(K, START_SEED));
  const [board, setBoard] = useState<Board>(start);
  const [moves, setMoves] = useState(0);
  const [plan, setPlan] = useState<Move[] | null>(null);
  const [step, setStep] = useState(0); // how many moves of the plan have been played
  const timer = useRef<number | undefined>(undefined);
  const done = isAwesomee(board);
  const playing = plan !== null && step < plan.length;
  const highlighted = new Set(
    playing && plan ? moveCells(plan[step]!, K).map(([x, y]) => `${x},${y}`) : [],
  );

  // Play the fastest fix: highlight the next move's cells, then apply it.
  useEffect(() => {
    if (!plan || step >= plan.length) return;
    timer.current = window.setTimeout(() => {
      setBoard((b) => applyMove(b, plan[step]!));
      setMoves((m) => m + 1);
      setStep((s) => s + 1);
    }, STEP_MS);
    return () => window.clearTimeout(timer.current);
  }, [plan, step]);

  const play = (move: Move) => {
    if (done || playing) return;
    setPlan(null);
    setBoard(applyMove(board, move));
    setMoves((m) => m + 1);
  };
  const load = (nextSeed: number) => {
    const next = randomBoard(K, nextSeed);
    setSeed(nextSeed);
    setStart(next);
    setBoard(next);
    setMoves(0);
    setPlan(null);
    setStep(0);
  };
  const showFix = () => {
    // Solve from the starting position so the count is the true minimum for this board.
    setBoard(start);
    setMoves(0);
    setStep(0);
    setPlan(solve(start) ?? []);
  };

  const button =
    "rounded border border-primary px-3 py-1.5 font-mono text-sm hover:bg-primary hover:text-primary-foreground disabled:opacity-40";

  return (
    <div className="mt-6 rounded-lg border border-border bg-background p-4">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className="mx-auto grid w-full max-w-[15rem] shrink-0 grid-cols-5 gap-0.5 rounded bg-border p-0.5"
          role="grid"
          aria-label={`Board, ${done ? "AWESOMEE" : "not yet AWESOMEE"}`}
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              const x = c - K;
              const y = r - K;
              const key = `${x},${y}`;
              return (
                <div
                  key={key}
                  role="gridcell"
                  className={`flex aspect-square items-center justify-center text-xl transition-colors duration-300 ${
                    highlighted.has(key)
                      ? "bg-primary/25"
                      : onDiagonal.has(key)
                        ? "bg-secondary"
                        : "bg-card"
                  } ${isCorner(x, y) ? "outline outline-2 -outline-offset-2 outline-primary" : ""} ${
                    x === 0 && y === 0 ? "font-mono text-[10px] text-muted-foreground" : ""
                  }`}
                >
                  {x === 0 && y === 0 ? "pivot" : SYMBOL[cell]}
                </div>
              );
            }),
          )}
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider">layer rotate ↻</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {[1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  disabled={done || playing}
                  onClick={() => play({ kind: "layer", i })}
                  className={button}
                >
                  layer {i}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider">half diagonal shift</p>
            <div className="mt-1 flex flex-wrap gap-2">
              {DIAGONALS.map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={done || playing}
                  onClick={() => play({ kind: "diagonal", d })}
                  className={button}
                >
                  D{SUB[d]} {ARROW[d]}
                </button>
              ))}
            </div>
          </div>
          <p className="font-mono text-sm" aria-live="polite">
            {done ? (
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
