const RATE_ENDPOINT = "https://open.er-api.com/v6/latest/USD";

export async function fetchUsdKrwRate({ timeoutMs = 5000 } = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(RATE_ENDPOINT, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Exchange rate request failed: ${response.status}`);
    }

    const payload = await response.json();
    const rate = Number(payload?.rates?.KRW);

    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error("KRW exchange rate is missing from the response.");
    }

    return {
      rate: Math.round(rate),
      provider: "open.er-api.com",
    };
  } finally {
    clearTimeout(timeout);
  }
}
