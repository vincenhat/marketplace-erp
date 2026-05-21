/**
 * Thin wrapper for openexchangerates.org. The Inngest job in
 * `inngest/functions/daily-fx-rates.ts` already calls `fetch` directly. This
 * module exists so we can centralise rate retrieval if we add caching or a
 * second provider later.
 */

export interface FxProvider {
  fetchRates(symbols: string[]): Promise<Record<string, number>>;
}

export class OpenExchangeRatesClient implements FxProvider {
  constructor(private readonly appId: string) {}

  async fetchRates(symbols: string[]): Promise<Record<string, number>> {
    const url = `https://openexchangerates.org/api/latest.json?app_id=${this.appId}&base=USD&symbols=${symbols.join(',')}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`FX provider returned ${res.status}`);
    const json = (await res.json()) as { rates: Record<string, number> };
    return json.rates;
  }
}
