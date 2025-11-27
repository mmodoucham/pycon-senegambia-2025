import { describe, it, expect } from "vitest";
import { sum } from "./sum";

describe("sum", () => {
  it("adds two positive numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  // TODO :
  // - test negative numbers
  // - test with zero
  // - test with large numbers
});
