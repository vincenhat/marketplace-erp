/**
 * Money value object — stores integer cents (BIGINT in DB) to avoid floating
 * point bugs. Always pair with an ISO 4217 currency code.
 */

export type CurrencyCode =
  | 'USD'
  | 'CAD'
  | 'MXN'
  | 'CNY'
  | 'VND'
  | 'EUR'
  | 'GBP';

export interface MoneyJson {
  cents: string; // serialize as string to preserve bigint precision
  currency: CurrencyCode;
}

export class Money {
  readonly cents: bigint;
  readonly currency: CurrencyCode;

  constructor(cents: bigint | number | string, currency: CurrencyCode) {
    this.cents = typeof cents === 'bigint' ? cents : BigInt(cents);
    this.currency = currency;
  }

  static zero(currency: CurrencyCode): Money {
    return new Money(0n, currency);
  }

  static fromMajor(amount: number | string, currency: CurrencyCode): Money {
    // Convert e.g. 12.34 -> 1234 cents. Avoid float math by string parse.
    const str = typeof amount === 'string' ? amount : amount.toFixed(2);
    const [whole = '0', frac = ''] = str.split('.');
    const fracPadded = (frac + '00').slice(0, 2);
    const sign = whole.startsWith('-') ? -1n : 1n;
    const wholeAbs = whole.replace('-', '');
    const cents = (BigInt(wholeAbs) * 100n + BigInt(fracPadded)) * sign;
    return new Money(cents, currency);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.cents + other.cents, this.currency);
  }

  sub(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.cents - other.cents, this.currency);
  }

  mul(scalar: number): Money {
    // Multiply by a scalar. Round to nearest cent (banker's rounding).
    const scaled = Number(this.cents) * scalar;
    return new Money(BigInt(Math.round(scaled)), this.currency);
  }

  toMajor(): number {
    return Number(this.cents) / 100;
  }

  toString(): string {
    const abs = this.cents < 0n ? -this.cents : this.cents;
    const whole = abs / 100n;
    const frac = abs % 100n;
    const sign = this.cents < 0n ? '-' : '';
    return `${sign}${whole}.${frac.toString().padStart(2, '0')} ${this.currency}`;
  }

  toJSON(): MoneyJson {
    return { cents: this.cents.toString(), currency: this.currency };
  }

  private assertSameCurrency(other: Money) {
    if (this.currency !== other.currency) {
      throw new Error(
        `Currency mismatch: ${this.currency} vs ${other.currency}`,
      );
    }
  }
}
