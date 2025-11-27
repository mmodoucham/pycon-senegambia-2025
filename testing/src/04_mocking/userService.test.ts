import { describe, it, expect, vi, beforeEach } from "vitest";
import { getMonthlyPriceInUserCurrency, UserAccount } from "./userService";
import * as externalApi from "./externalApi";

// EXERCISE VERSION – write the mocks live during the workshop.

describe("getMonthlyPriceInUserCurrency (exercise)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns base price for USD users", async () => {
    const user: UserAccount = {
      id: 1,
      name: "Alice",
      plan: "pro",
      currency: "USD"
    };
    const price = await getMonthlyPriceInUserCurrency(user);
    expect(price).toBe(20);
  });

  // TODO:
  // - mock fetchExchangeRate to control rates
  // - test EUR, GMD, etc.
  // - test free vs enterprise plans
  // - test behaviour when API fails
});
