export async function fetchExchangeRate(base: string, target: string): Promise<number> {
  // In a real app this would call a remote HTTP API.
  // Here we'll mock it in tests so we don't depend on the network.
  const url = `https://api.exchangerate.host/latest?base=${base}&symbols=${target}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch exchange rate");
  }
  const data = (await res.json()) as any;
  return data.rates[target];
}
