import { inngest } from '../client';

const TARGET_CURRENCIES = ['CAD', 'MXN', 'CNY', 'VND'] as const;

export const dailyFxRates = inngest.createFunction(
  {
    id: 'fx.daily-sync',
    name: 'Daily FX rates sync',
    retries: 3,
  },
  [
    { event: 'fx.daily-sync.requested' },
    // Run automatically every day at 02:00 UTC.
    { cron: '0 2 * * *' },
  ],
  async ({ event, step }) => {
    const eventDate =
      event && 'data' in event && event.data && 'date' in event.data
        ? event.data.date
        : undefined;
    const date = eventDate ? new Date(eventDate) : new Date();
    date.setUTCHours(0, 0, 0, 0);

    const provider = process.env.FX_PROVIDER ?? 'openexchangerates';
    const appId = process.env.OPENEXCHANGERATES_APP_ID;

    if (!appId) {
      // No credentials yet — log and skip. Phase 1 placeholder.
      return {
        skipped: true,
        reason: 'OPENEXCHANGERATES_APP_ID not configured',
      };
    }

    const rates = await step.run('fetch-rates', async () => {
      const url = `https://openexchangerates.org/api/latest.json?app_id=${appId}&base=USD&symbols=${TARGET_CURRENCIES.join(
        ',',
      )}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`FX provider returned ${res.status}`);
      }
      const json = (await res.json()) as { rates: Record<string, number> };
      // Provider gives USD->X. We store X->USD, so invert.
      const out: Array<{ currency: string; rate: number }> = [];
      for (const c of TARGET_CURRENCIES) {
        const usdToX = json.rates[c];
        if (typeof usdToX === 'number' && usdToX > 0) {
          out.push({ currency: c, rate: 1 / usdToX });
        }
      }
      return out;
    });

    await step.run('persist-rates', async () => {
      const { prisma } = await import('@/server/db');
      for (const r of rates) {
        await prisma.exchangeRate.upsert({
          where: {
            currency_date_source: {
              currency: r.currency,
              date,
              source: 'OPENEXCHANGERATES',
            },
          },
          update: { rate: r.rate },
          create: {
            currency: r.currency,
            date,
            rate: r.rate,
            source: 'OPENEXCHANGERATES',
          },
        });
      }
    });

    return { provider, date: date.toISOString(), persisted: rates.length };
  },
);
