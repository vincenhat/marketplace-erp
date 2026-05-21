/**
 * Common interface every marketplace adapter must implement. Keep this stable
 * so we can plug in Amazon, Walmart, Shopify, eBay, TikTok behind a single
 * orchestrator.
 */

import type { CurrencyCode } from '@/lib/money';

export interface MarketplaceCredentials {
  /** Encrypted credential blob. Decryption happens inside the adapter. */
  cipher: Uint8Array;
}

export interface MarketplaceOrder {
  marketplaceOrderId: string;
  buyerCurrency: CurrencyCode;
  buyerTotalCents: bigint;
  status:
    | 'pending'
    | 'shipped'
    | 'delivered'
    | 'refunded'
    | 'cancelled';
  purchaseDate: Date;
  items: Array<{
    sku: string;
    qty: number;
    unitPriceCents: bigint;
  }>;
}

export interface MarketplaceInventoryLevel {
  sku: string;
  warehouseCode: string;
  onHand: number;
  reserved: number;
  inTransit: number;
}

export interface SettlementReportMeta {
  reportId: string;
  periodStart: Date;
  periodEnd: Date;
  status: 'pending' | 'ready' | 'parsed';
}

export interface MarketplaceAdapter {
  readonly id: string;
  fetchOrders(since: Date): Promise<MarketplaceOrder[]>;
  fetchInventory(): Promise<MarketplaceInventoryLevel[]>;
  fetchSettlementReports(since: Date): Promise<SettlementReportMeta[]>;
  downloadSettlementCsv(reportId: string): Promise<string>;
}
