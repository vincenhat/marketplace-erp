# Multi-currency

Base currency: **USD** (LLC Mỹ).

## Storage rules

Every monetary amount is stored as `BigInt` cents and paired with a currency
code in the **same row** (or via parent FK). For accounting tables we store
both:

- `amount_native_cents` + `currency` — the booking amount as it happened.
- `amount_usd_cents` — converted at the booking date FX rate.

The `journal_lines.debit_cents` and `journal_lines.credit_cents` are always
**USD cents**.

## FX rate source

`exchange_rate` table stores the daily mid-market rate from
openexchangerates.org as `currency_X -> USD`. The `fx.daily-sync` Inngest
function refreshes this every day at 02:00 UTC.

## Conversion helper

```ts
import { Money } from '@/lib/money';
import { convertToUsd } from '@/lib/fx';

const cad = Money.fromMajor(50, 'CAD');
const usd = await convertToUsd(cad, fxLookup, orderDate);
```

## FX gain/loss

We recognise FX gain/loss in two situations:

1. **Realized** — when an Accounts Receivable in non-USD settles to cash and
   the FX rate has moved between booking and settlement.

   ```
   FX Gain (realized) = amount_usd_at_settlement - amount_usd_at_booking
   ```

   Posted to `5300 — FX Gain/Loss — Realized`.

2. **Unrealized** — at month-end, revalue any open AR/AP in non-USD using
   the latest FX rate. Booked to `5301 — FX Gain/Loss — Unrealized` and
   reversed at the start of the next period.

## Pitfalls

- Never do `parseFloat(amount) * rate`. Use `Money.fromMajor` and
  `convertToUsd`.
- The OpenExchangeRates API returns USD->X. We store X->USD (inverted) so
  the math is `cents_native * rate = cents_usd`.
- When a marketplace gives us its own FX rate (Amazon SLR), prefer that over
  the OXR rate so book-to-settlement matches.
