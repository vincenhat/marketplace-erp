import { EventSchemas, Inngest } from 'inngest';

/**
 * Strongly typed Inngest events. Add new events here as new background jobs
 * are introduced. Keep names dotted (`domain.action.qualifier`).
 */
type Events = {
  'fx.daily-sync.requested': {
    data: { date?: string };
  };
  'amazon.orders.sync-requested': {
    data: {
      marketplaceAccountId: string;
      since?: string;
    };
  };
  'amazon.settlement.report-scheduled': {
    data: {
      marketplaceAccountId: string;
      reportId: string;
    };
  };
  'qbo.daily-sync.requested': {
    data: { organizationId: string };
  };
};

export const inngest = new Inngest({
  id: 'marketplace-erp',
  schemas: new EventSchemas().fromRecord<Events>(),
});
