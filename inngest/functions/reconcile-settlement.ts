import { inngest } from '../client';

export const reconcileSettlement = inngest.createFunction(
  {
    id: 'settlement.reconcile',
    name: 'Reconcile settlement against orders',
    retries: 3,
  },
  { event: 'amazon.settlement.report-scheduled' },
  async () => {
    return {
      placeholder: true,
      message: 'Settlement reconciliation lands in Phase 3 (CSV parser).',
    };
  },
);
