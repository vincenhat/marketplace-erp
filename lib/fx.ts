import { Money, type CurrencyCode } from './money';

export interface FxRateLookup {
  /**
   * Resolve the rate for `from -> USD` at the given date. Implementations
   * typically query the `exchange_rate` table.
   */
  rateToUsd(from: CurrencyCode, date: Date): Promise<number>;
}

/**
 * Convert a Money amount to USD using the lookup. Always pass the date that
 * matches the business event (order date for orders, settlement date for
 * realized FX gain/loss).
 */
export async function convertToUsd(
  money: Money,
  lookup: FxRateLookup,
  date: Date,
): Promise<Money> {
  if (money.currency === 'USD') return money;
  const rate = await lookup.rateToUsd(money.currency, date);
  // money in native cents -> usd cents = native_cents * rate (rate is native->USD).
  return new Money(BigInt(Math.round(Number(money.cents) * rate)), 'USD');
}

/**
 * Compute realized FX gain/loss in USD cents.
 *  > 0 means we gained (FX moved in our favor between booking and settlement).
 *  < 0 means we lost.
 */
export function realizedFxGainLossCents(
  amountUsdAtBooking: bigint,
  amountUsdAtSettlement: bigint,
): bigint {
  return amountUsdAtSettlement - amountUsdAtBooking;
}
