import type { MarketplaceAdapter } from '../types';
import { AmazonSpApiClient, type AmazonSpApiClientOptions } from './client';
import { listOrders } from './orders';
import { listInventory } from './inventory';
import { listSettlementReports, downloadSettlementCsv } from './settlements';

export class AmazonAdapter implements MarketplaceAdapter {
  readonly id = 'amazon';
  private readonly client: AmazonSpApiClient;

  constructor(opts: AmazonSpApiClientOptions) {
    this.client = new AmazonSpApiClient(opts);
  }

  async fetchOrders(since: Date) {
    return listOrders(this.client, since);
  }

  async fetchInventory() {
    return listInventory(this.client);
  }

  async fetchSettlementReports(since: Date) {
    return listSettlementReports(this.client, since);
  }

  async downloadSettlementCsv(reportId: string) {
    return downloadSettlementCsv(this.client, reportId);
  }
}
