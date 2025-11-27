export type Operation = "add" | "subtract" | "multiply" | "divide";

export function calculate(a: number, b: number, op: Operation): number {
  if (op === "add") return a + b;
  if (op === "subtract") return a - b;
  if (op === "multiply") return a * b;
  if (op === "divide") {
    // Intentional bug: no check for divide by zero.
    return a / b;
  }
  // Fallback that should never happen.
  throw new Error("Unknown operation");
}
