import { describe, it, expect } from "vitest";
import { calculate } from "./calculator";

describe("calculate (solution)", () => {
  it("adds numbers", () => {
    expect(calculate(2, 3, "add")).toBe(5);
  });

  it("subtracts numbers", () => {
    expect(calculate(5, 3, "subtract")).toBe(2);
  });

  it("multiplies numbers", () => {
    expect(calculate(4, 3, "multiply")).toBe(12);
  });

  it("divides numbers", () => {
    expect(calculate(10, 2, "divide")).toBe(5);
  });

  it("handles divide by zero (one possible convention)", () => {
    // Option 1: expect Infinity but clearly document it.
    expect(calculate(1, 0, "divide")).toBe(Infinity);
    // Option 2: change implementation to throw and update this test accordingly.
  });

  it("works with negative numbers", () => {
    expect(calculate(-2, -3, "add")).toBe(-5);
    expect(calculate(-2, 3, "subtract")).toBe(-5);
  });
});
