import { inngest } from '../client';

export const pullAmazonSettlement = inngest.createFunction(
  {
    id: 'amazon.pull-settlement',
    name: 'Download Amazon settlement report',
    retries: 5,
  },
  { event: 'amazon.settlement.report-scheduled' },
  async ({ event }) => {
    return {
      placeholder: true,
      reportId: event.data.reportId,
      message: 'Settlement download/parse implemented in Phase 3.',
    };
  },
);
