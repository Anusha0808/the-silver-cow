import { useState } from "react";
import {
  diagonalCells,
  isAwesomee,
  isCorner,
  randomBoard,
  rotateLayer,
  shiftDiagonal,
  type Board,
} from "@/lib/noughts";

const K = 3;
const SYMBOL = { O: "⭕", X: "❌" } as const;
const DIAGONALS = [1, 2, 3, 4] as const;
const DIAGONAL_LABEL = { 1: "D₁ ↘", 2: "D₂ ↙", 3: "D₃ ↖", 4: "D₄ ↗" } as const;

const onDiagonal = new Set(
  DIAGONALS.flatMap((d) => diagonalCells(d, K).map(([x, y]) => `${x},${y}`)),
);

/** A 7 × 7 playground for the puzzle: rotate layers, shift half-diagonals, count moves. */
export function NoughtsBoard() {
  const [seed, setSeed] = useState(2026);
  const [board, setBoard] = useState<Board>(() => randomBoard(K, 2026));
  const [moves, setMoves] = useState(0);
  const done = isAwesomee(board);

  const play = (next: Board) => {
    if (done) return;
    setBoard(next);
    setMoves((m) => m + 1);
  };
  const reset = (nextSeed: number) => {
    setSeed(nextSeed);
    setBoard(randomBoard(K, nextSeed));
    setMoves(0);
  };

  return (
    <div className="mt-6 rounded-lg border border-border bg-background p-4">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className="mx-auto grid w-full max-w-[19rem] shrink-0 grid-cols-7 gap-0.5 rounded bg-border p-0.5"
          role="grid"
          aria-label={`Board, ${done ? "AWESOMEE" : "not yet AWESOMEE"}`}
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              const x = c - K;
              const y = r - K;
              const corner = isCorner(x, y);
              return (
                <div
                  key={`${x},${y}`}
                  role="gridcell"
                  className={`flex aspect-square items-center justify-center text-base sm:text-lg ${
                    onDiagonal.has(`${x},${y}`) ? "bg-secondary" : "bg-card"
                  } ${corner ? "outline outline-2 -outline-offset-2 outline-primary" : ""} ${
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
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  type="button"
                  disabled={done}
                  onClick={() => play(rotateLayer(board, i))}
                  className="rounded border border-primary px-3 py-1.5 font-mono text-sm hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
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
                  disabled={done}
                  onClick={() => play(shiftDiagonal(board, d))}
                  className="rounded border border-primary px-3 py-1.5 font-mono text-sm hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
                >
                  {DIAGONAL_LABEL[d]}
                </button>
              ))}
            </div>
          </div>
          <p className="font-mono text-sm" aria-live="polite">
            {done ? (
              <strong className="text-primary">
                AWESOMEE in {moves} {moves === 1 ? "move" : "moves"}! Can you do it in fewer?
              </strong>
            ) : (
              `moves: ${moves}`
            )}
          </p>
          <div className="flex flex-wrap gap-4 font-mono text-xs">
            <button
              type="button"
              onClick={() => reset(seed)}
              className="text-primary hover:underline"
            >
              ↺ restart this board
            </button>
            <button
              type="button"
              onClick={() => reset((seed * 48271 + moves + 1) % 2147483647)}
              className="text-primary hover:underline"
            >
              new board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
