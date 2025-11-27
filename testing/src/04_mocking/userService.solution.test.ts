import { describe, it, expect, vi, beforeEach } from "vitest";
import { getMonthlyPriceInUserCurrency, UserAccount } from "./userService";
import * as externalApi from "./externalApi";

describe("getMonthlyPriceInUserCurrency (solution)", () => {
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

  it("converts price for EUR users", async () => {
    const user: UserAccount = {
      id: 2,
      name: "Bob",
      plan: "pro",
      currency: "EUR"
    };

    const spy = vi.spyOn(externalApi, "fetchExchangeRate");
    spy.mockResolvedValue(0.9); // 1 USD = 0.9 EUR

    const price = await getMonthlyPriceInUserCurrency(user);
    expect(price).toBe(18);
    expect(spy).toHaveBeenCalledWith("USD", "EUR");
  });

  it("handles free plan", async () => {
    const user: UserAccount = {
      id: 3,
      name: "Charlie",
      plan: "free",
      currency: "GMD"
    };

    const spy = vi.spyOn(externalApi, "fetchExchangeRate");
    spy.mockResolvedValue(70);

    const price = await getMonthlyPriceInUserCurrency(user);
    expect(price).toBe(0);
    // Optionally assert no call to external API if you change implementation.
  });

  it("calculates enterprise plan", async () => {
    const user: UserAccount = {
      id: 4,
      name: "Dora",
      plan: "enterprise",
      currency: "GMD"
    };

    const spy = vi.spyOn(externalApi, "fetchExchangeRate");
    spy.mockResolvedValue(70);

    const price = await getMonthlyPriceInUserCurrency(user);
    expect(price).toBe(6930); // 99 * 70
    expect(spy).toHaveBeenCalled();
  });
});
