import { inngest } from '../client';

export const syncAmazonInventory = inngest.createFunction(
  {
    id: 'amazon.sync-inventory',
    name: 'Sync Amazon FBA inventory',
    retries: 3,
  },
  // Hourly snapshot of FBA inventory levels.
  { cron: '0 * * * *' },
  async () => {
    return {
      placeholder: true,
      message: 'FBA inventory sync wired in Phase 1 with SP-API adapter.',
    };
  },
);
