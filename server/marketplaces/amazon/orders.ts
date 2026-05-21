import type { AmazonSpApiClient } from './client';
import type { MarketplaceOrder } from '../types';

export async function listOrders(
  _client: AmazonSpApiClient,
  _since: Date,
): Promise<MarketplaceOrder[]> {
  // Phase 1 placeholder. Real implementation paginates through SP-API
  // Orders v0 endpoint, with idempotent upsert by marketplaceOrderId.
  return [];
}
