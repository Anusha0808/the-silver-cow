import { describe, expect, it } from "vitest";
import {
  applyMove,
  isAwesomee,
  randomBoard,
  ringCells,
  rotateLayer,
  shiftDiagonal,
  solve,
  type Board,
} from "./noughts";

const parse = (rows: string[]): Board => rows.map((r) => [...r] as Board[number]);
const show = (b: Board) => b.map((r) => r.join(""));

describe("noughts and crosses board", () => {
  it("walks each layer once, clockwise", () => {
    expect(ringCells(1)).toEqual([
      [-1, -1],
      [0, -1],
      [1, -1],
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 1],
      [-1, 0],
    ]);
    expect(ringCells(3)).toHaveLength(24);
  });

  it("rotates a layer clockwise by one cell", () => {
    const b = parse(["XOO", "OOO", "OOO"]);
    expect(show(rotateLayer(b, 1))).toEqual(["OXO", "OOO", "OOO"]);
  });

  it("shifts a half-diagonal towards the pivot, wrapping the inner cell outwards", () => {
    const b = parse(["XOOOO", "OOOOO", "OOOOO", "OOOOO", "OOOOO"]);
    const once = shiftDiagonal(b, 1);
    expect(once[1]![1]).toBe("X");
    expect(once[0]![0]).toBe("O");
    expect(shiftDiagonal(once, 1)[0]![0]).toBe("X");
  });

  it("detects AWESOMEE boards", () => {
    expect(isAwesomee(parse(["XOX", "OOO", "XOX"]))).toBe(true);
    expect(isAwesomee(parse(["XOO", "OOO", "XOX"]))).toBe(false);
  });

  it("deals the same non-AWESOMEE board for the same seed", () => {
    expect(randomBoard(3, 42)).toEqual(randomBoard(3, 42));
    expect(isAwesomee(randomBoard(3, 42))).toBe(false);
  });
});

describe("noughts and crosses solver", () => {
  it("finds a shortest fix for 5 × 5 boards, never more than 8 moves", () => {
    for (let seed = 1; seed <= 40; seed++) {
      const board = randomBoard(2, seed * 7919);
      const path = solve(board);
      expect(path).not.toBeNull();
      expect(path!.length).toBeLessThanOrEqual(8);
      expect(isAwesomee(path!.reduce(applyMove, board))).toBe(true);
    }
  });

  it("returns no moves for a board that is already AWESOMEE", () => {
    expect(solve(parse(["XOOOX", "OOOOO", "OOOOO", "OOOOO", "XOOOX"]))).toEqual([]);
  });

  it("finds a one-move fix when there is one", () => {
    const b = shiftDiagonal(parse(["XOOOX", "OOOOO", "OOOOO", "OOOOO", "XOOOX"]), 1);
    expect(isAwesomee(b)).toBe(false);
    expect(solve(b)).toHaveLength(1);
  });
});
