/**
 * Thin wrapper around the SP-API SDK. Phase 1 placeholder until credentials
 * are added; once available, swap to `@scaleleap/selling-partner-api-sdk`.
 */

export interface AmazonSpApiClientOptions {
  region: 'us-east-1' | 'eu-west-1' | 'us-west-2';
  marketplaceId: string;
  refreshToken: string;
  clientId: string;
  clientSecret: string;
  awsAccessKeyId: string;
  awsSecretAccessKey: string;
  roleArn: string;
}

export class AmazonSpApiClient {
  constructor(private readonly opts: AmazonSpApiClientOptions) {}

  // Placeholder methods — implemented in Phase 1.
  async listOrders(_since: Date) {
    return [];
  }

  async getInventorySummaries() {
    return [];
  }

  async listSettlementReports() {
    return [];
  }

  async getMarketplaceId(): Promise<string> {
    return this.opts.marketplaceId;
  }
}
