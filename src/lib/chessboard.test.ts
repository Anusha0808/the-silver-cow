import { describe, expect, it } from "vitest";
import { cellColor, colorCounts, neighbours, REMOVED } from "./chessboard";

describe("mutilated chessboard", () => {
  it("removes two corners of the same colour, leaving 32 vs 30", () => {
    const [a, b] = REMOVED as [number, number];
    expect(cellColor(a)).toBe(cellColor(b));
    expect(colorCounts()).toEqual({ dark: 32, light: 30 });
  });
  it("never offers a removed corner as a neighbour", () => {
    expect(neighbours(1)).not.toContain(0);
    expect(neighbours(62)).not.toContain(63);
  });
});
