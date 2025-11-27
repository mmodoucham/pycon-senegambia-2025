import { describe, it, expect } from "vitest";
import { getUserDisplayName } from "./buggyApi";

// This suite exposes the bugs in buggyApi.ts.
// Use it during the debugging part of the workshop.

describe("getUserDisplayName (buggy)", () => {
  it("returns a display name for user with email", async () => {
    const name = await getUserDisplayName(1);
    expect(name).toBe("Alice <alice@example.com>");
  });

  it("handles user without email", async () => {
    // This will currently throw due to the bug.
    const name = await getUserDisplayName(2);
    expect(name).toBe("Bob");
  });

  it("throws for unknown user", async () => {
    // Decide expected behaviour in the workshop, then fix impl.
    await expect(getUserDisplayName(999)).rejects.toThrow();
  });
});
