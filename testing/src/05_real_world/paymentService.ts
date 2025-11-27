import { getConfig } from "./config";

export interface PaymentRequest {
  userId: number;
  amount: number;
  currency: string;
  hasCoupon: boolean;
}

export interface ChargeResult {
  success: boolean;
  finalAmount: number;
  message?: string;
}

// NOTE: For workshop simplicity this is kept in the same file.
// In a real app, you'd likely put this in its own module.
async function chargeCard(amount: number, currency: string, apiKey: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 10));

  if (!apiKey || apiKey === "dev-key") {
    // In production, using the dev-key would be a bug.
    return false;
  }

  if (amount <= 0) {
    return false;
  }

  // Simulate a success from provider.
  return true;
}

export async function processPayment(req: PaymentRequest): Promise<ChargeResult> {
  const config = getConfig();

  let finalAmount = req.amount;

  if (config.enableDiscounts && req.hasCoupon) {
    finalAmount = finalAmount * 0.9; // 10% discount
  }

  const ok = await chargeCard(finalAmount, req.currency, config.paymentProviderApiKey);

  if (!ok) {
    return {
      success: false,
      finalAmount,
      message: "Payment failed"
    };
  }

  return {
    success: true,
    finalAmount
  };
}
