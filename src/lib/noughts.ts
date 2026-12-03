// Board logic for the "Noughts and Crosses" puzzle of the week.
// Cells are addressed as (x, y) with x = column and y = row, both from −k to k; (0, 0) is the pivot.

export type Cell = "O" | "X";
export type Board = Cell[][]; // board[y + k][x + k]

export const sizeOf = (board: Board) => (board.length - 1) / 2;

const get = (b: Board, k: number, x: number, y: number) => b[y + k]![x + k]!;

/** Cells of layer i in clockwise order, starting at the top-left corner. */
export function ringCells(i: number): [number, number][] {
  const cells: [number, number][] = [];
  for (let x = -i; x < i; x++) cells.push([x, -i]); // top edge, left to right
  for (let y = -i; y < i; y++) cells.push([i, y]); // right edge, top to bottom
  for (let x = i; x > -i; x--) cells.push([x, i]); // bottom edge, right to left
  for (let y = i; y > -i; y--) cells.push([-i, y]); // left edge, bottom to top
  return cells;
}

/** Half-diagonal d (1..4) from the outer corner inwards: D1 top-left, D2 top-right, D3 bottom-right, D4 bottom-left. */
export function diagonalCells(d: 1 | 2 | 3 | 4, k: number): [number, number][] {
  const [sx, sy] = ({ 1: [-1, -1], 2: [1, -1], 3: [1, 1], 4: [-1, 1] } as const)[d];
  const cells: [number, number][] = [];
  for (let i = k; i >= 1; i--) cells.push([sx * i, sy * i]);
  return cells;
}

/** Moves the value in each cell to the next cell in `cells`; the last value wraps to the first cell. */
function cycle(board: Board, cells: [number, number][]): Board {
  const k = sizeOf(board);
  const next = board.map((row) => [...row]);
  cells.forEach(([x, y], j) => {
    const [nx, ny] = cells[(j + 1) % cells.length]!;
    next[ny + k]![nx + k] = get(board, k, x, y);
  });
  return next;
}

/** Layer Rotate: layer i one step clockwise. */
export const rotateLayer = (board: Board, i: number) => cycle(board, ringCells(i));

/** Half Diagonal Shift: every cell of D_d one step towards the pivot; the innermost wraps to the outer corner. */
export const shiftDiagonal = (board: Board, d: 1 | 2 | 3 | 4) =>
  cycle(board, diagonalCells(d, sizeOf(board)));

export function isCorner(x: number, y: number): boolean {
  return x !== 0 && Math.abs(x) === Math.abs(y);
}

/** AWESOMEE: in every layer, the four corners hold the same symbol. */
export function isAwesomee(board: Board): boolean {
  const k = sizeOf(board);
  for (let i = 1; i <= k; i++) {
    const corners = [
      get(board, k, -i, -i),
      get(board, k, i, -i),
      get(board, k, i, i),
      get(board, k, -i, i),
    ];
    if (!corners.every((c) => c === corners[0])) return false;
  }
  return true;
}

/** A board from a seed (same seed, same board), redrawn until it isn't already AWESOMEE. */
export function randomBoard(k: number, seed: number): Board {
  let s = seed >>> 0 || 1;
  const rand = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  for (;;) {
    const n = 2 * k + 1;
    const board: Board = Array.from({ length: n }, () =>
      Array.from({ length: n }, () => (rand() < 0.5 ? "O" : "X")),
    );
    if (!isAwesomee(board)) return board;
  }
}
