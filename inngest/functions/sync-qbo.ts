import { inngest } from '../client';

export const syncQbo = inngest.createFunction(
  {
    id: 'qbo.daily-sync',
    name: 'QuickBooks Online nightly sync',
    retries: 3,
  },
  [
    { event: 'qbo.daily-sync.requested' },
    // 02:00 UTC nightly.
    { cron: '0 2 * * *' },
  ],
  async () => {
    return {
      placeholder: true,
      message: 'QBO sync wired in Phase 5.',
    };
  },
);
