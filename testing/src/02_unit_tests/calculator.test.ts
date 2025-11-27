import { describe, it, expect } from "vitest";
import { calculate } from "./calculator";

describe("calculate (exercise)", () => {
  it("adds numbers", () => {
    expect(calculate(2, 3, "add")).toBe(5);
  });

  // TODO (during workshop):
  // - tests for subtract, multiply, divide
  // - what should happen on divide by zero?
  // - test negative numbers
  // - test large numbers
});
