import { describe, it, expect, vi, beforeEach } from "vitest";
import { processPayment, PaymentRequest } from "./paymentService";
import * as configModule from "./config";

describe("processPayment (solution)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("charges full amount when discounts are disabled", async () => {
    const configSpy = vi.spyOn(configModule, "getConfig");
    configSpy.mockReturnValue({
      baseCurrency: "USD",
      paymentProviderApiKey: "prod-key",
      enableDiscounts: false
    });

    const req: PaymentRequest = {
      userId: 1,
      amount: 100,
      currency: "USD",
      hasCoupon: true
    };

    const result = await processPayment(req);
    expect(result.success).toBe(true);
    expect(result.finalAmount).toBe(100);
  });

  it("applies discounts when enabled and coupon present", async () => {
    const configSpy = vi.spyOn(configModule, "getConfig");
    configSpy.mockReturnValue({
      baseCurrency: "USD",
      paymentProviderApiKey: "prod-key",
      enableDiscounts: true
    });

    const req: PaymentRequest = {
      userId: 2,
      amount: 200,
      currency: "USD",
      hasCoupon: true
    };

    const result = await processPayment(req);
    expect(result.success).toBe(true);
    expect(result.finalAmount).toBe(180);
  });

  it("fails when using dev API key", async () => {
    const configSpy = vi.spyOn(configModule, "getConfig");
    configSpy.mockReturnValue({
      baseCurrency: "USD",
      paymentProviderApiKey: "dev-key",
      enableDiscounts: false
    });

    const req: PaymentRequest = {
      userId: 3,
      amount: 100,
      currency: "USD",
      hasCoupon: false
    };

    const result = await processPayment(req);
    expect(result.success).toBe(false);
    expect(result.message).toBe("Payment failed");
  });

  it("fails for non-positive amounts", async () => {
    const configSpy = vi.spyOn(configModule, "getConfig");
    configSpy.mockReturnValue({
      baseCurrency: "USD",
      paymentProviderApiKey: "prod-key",
      enableDiscounts: false
    });

    const req: PaymentRequest = {
      userId: 4,
      amount: 0,
      currency: "USD",
      hasCoupon: false
    };

    const result = await processPayment(req);
    expect(result.success).toBe(false);
  });
});
