import { serve } from 'inngest/next';
import { inngest } from '@/inngest/client';
import { dailyFxRates } from '@/inngest/functions/daily-fx-rates';
import { syncAmazonOrders } from '@/inngest/functions/sync-amazon-orders';
import { syncAmazonInventory } from '@/inngest/functions/sync-amazon-inventory';
import { pullAmazonSettlement } from '@/inngest/functions/pull-amazon-settlement';
import { reconcileSettlement } from '@/inngest/functions/reconcile-settlement';
import { syncQbo } from '@/inngest/functions/sync-qbo';
import { cashflowForecast } from '@/inngest/functions/cashflow-forecast';

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    dailyFxRates,
    syncAmazonOrders,
    syncAmazonInventory,
    pullAmazonSettlement,
    reconcileSettlement,
    syncQbo,
    cashflowForecast,
  ],
});
