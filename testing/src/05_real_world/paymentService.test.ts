import { describe, it, expect } from "vitest";
import { processPayment, PaymentRequest } from "./paymentService";

// EXERCISE VERSION – you'll complete this with the group.

describe("processPayment (exercise)", () => {
  it("charges full amount when discounts disabled", async () => {
    const req: PaymentRequest = {
      userId: 1,
      amount: 100,
      currency: "USD",
      hasCoupon: true
    };

    // TODO:
    // - mock getConfig so enableDiscounts is false
    // - assert finalAmount is 100
    const result = await processPayment(req);
    expect(result.finalAmount).toBe(100);
  });

  // TODO:
  // - test with discounts enabled
  // - test API key invalid (payment fails)
  // - test invalid amounts
});
