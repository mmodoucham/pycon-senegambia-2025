import { fetchExchangeRate } from "./externalApi";

export type UserPlan = "free" | "pro" | "enterprise";

export interface UserAccount {
  id: number;
  name: string;
  plan: UserPlan;
  currency: string; // e.g. "USD", "EUR", "GMD"
}

const BASE_CURRENCY = "USD";

export async function getMonthlyPriceInUserCurrency(user: UserAccount): Promise<number> {
  const basePrice =
    user.plan === "free" ? 0 :
    user.plan === "pro" ? 20 :
    99; // enterprise

  if (user.currency === BASE_CURRENCY) {
    return basePrice;
  }

  const rate = await fetchExchangeRate(BASE_CURRENCY, user.currency);
  const converted = basePrice * rate;

  // Round to 2 decimals for display.
  return Math.round(converted * 100) / 100;
}
