import { inngest } from '../client';

export const cashflowForecast = inngest.createFunction(
  {
    id: 'cashflow.forecast',
    name: 'Cash flow forecast (rolling 90 days)',
    retries: 2,
  },
  // Refresh every 6 hours.
  { cron: '0 */6 * * *' },
  async () => {
    return {
      placeholder: true,
      message: 'Cashflow projection wired in Phase 6.',
    };
  },
);
