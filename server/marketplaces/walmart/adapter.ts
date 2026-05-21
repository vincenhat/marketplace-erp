import type {
  MarketplaceAdapter,
  MarketplaceInventoryLevel,
  MarketplaceOrder,
  SettlementReportMeta,
} from '../types';

/**
 * Walmart Marketplace adapter — Phase 2.
 */
export class WalmartAdapter implements MarketplaceAdapter {
  readonly id = 'walmart';

  async fetchOrders(_since: Date): Promise<MarketplaceOrder[]> {
    return [];
  }

  async fetchInventory(): Promise<MarketplaceInventoryLevel[]> {
    return [];
  }

  async fetchSettlementReports(_since: Date): Promise<SettlementReportMeta[]> {
    return [];
  }

  async downloadSettlementCsv(_reportId: string): Promise<string> {
    return '';
  }
}
