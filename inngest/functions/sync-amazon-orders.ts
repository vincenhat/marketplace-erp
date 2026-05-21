import { inngest } from '../client';

/**
 * Phase 1 placeholder. Once the Amazon SP-API adapter lands we will:
 *  1. Fetch orders since `event.data.since`.
 *  2. Upsert into `orders` table (idempotent by marketplaceOrderId).
 *  3. Emit follow-up events for fee + COGS calculation.
 */
export const syncAmazonOrders = inngest.createFunction(
  {
    id: 'amazon.sync-orders',
    name: 'Sync Amazon orders',
    retries: 5,
  },
  { event: 'amazon.orders.sync-requested' },
  async ({ event, step, logger }) => {
    logger.info('Sync Amazon orders requested', event.data);

    await step.sleep('placeholder-debounce', '5s');

    return {
      placeholder: true,
      marketplaceAccountId: event.data.marketplaceAccountId,
      message:
        'Amazon SP-API adapter not yet implemented. See server/marketplaces/amazon/.',
    };
  },
);
