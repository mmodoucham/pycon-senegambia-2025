export interface AppConfig {
  baseCurrency: string;
  paymentProviderApiKey: string;
  enableDiscounts: boolean;
}

export function getConfig(): AppConfig {
  return {
    baseCurrency: process.env.BASE_CURRENCY || "USD",
    paymentProviderApiKey: process.env.PAYMENT_API_KEY || "dev-key",
    enableDiscounts: process.env.ENABLE_DISCOUNTS === "true"
  };
}
