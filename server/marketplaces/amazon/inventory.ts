import type { AmazonSpApiClient } from './client';
import type { MarketplaceInventoryLevel } from '../types';

export async function listInventory(
  _client: AmazonSpApiClient,
): Promise<MarketplaceInventoryLevel[]> {
  // Phase 1 placeholder — will use FBA Inventory API.
  return [];
}
