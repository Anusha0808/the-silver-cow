// The mutilated chessboard puzzle: an 8x8 board with two opposite corners removed.
export const SIZE = 8;
export const REMOVED = [0, SIZE * SIZE - 1];

export function isRemoved(cell: number): boolean {
  return REMOVED.includes(cell);
}

export function cellColor(cell: number): "dark" | "light" {
  const row = Math.floor(cell / SIZE);
  const col = cell % SIZE;
  return (row + col) % 2 === 0 ? "light" : "dark";
}

/** Squares sharing an edge with this one that are still on the board. */
export function neighbours(cell: number): number[] {
  const row = Math.floor(cell / SIZE);
  const col = cell % SIZE;
  const result: number[] = [];
  if (row > 0) result.push(cell - SIZE);
  if (row < SIZE - 1) result.push(cell + SIZE);
  if (col > 0) result.push(cell - 1);
  if (col < SIZE - 1) result.push(cell + 1);
  return result.filter((n) => !isRemoved(n));
}

export function colorCounts(): { dark: number; light: number } {
  let dark = 0;
  let light = 0;
  for (let cell = 0; cell < SIZE * SIZE; cell++) {
    if (isRemoved(cell)) continue;
    if (cellColor(cell) === "dark") dark++;
    else light++;
  }
  return { dark, light };
}
