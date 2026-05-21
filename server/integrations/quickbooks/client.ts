/**
 * QuickBooks Online client — Phase 5. Will use the official Intuit OAuth2
 * flow + REST API. We deliberately keep accounting state inside Postgres so
 * QBO becomes a downstream destination, not a runtime dependency.
 */

export interface QboClientOptions {
  realmId: string;
  accessToken: string;
  refreshToken: string;
  environment: 'sandbox' | 'production';
}

export class QboClient {
  constructor(private readonly opts: QboClientOptions) {}

  async createJournalEntry(_payload: unknown): Promise<{ id: string }> {
    // Placeholder — Phase 5.
    return { id: 'placeholder' };
  }
}
