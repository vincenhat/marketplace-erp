/**
 * TaxJar wrapper — Phase 5. We mostly use it for nexus check + filing prep;
 * marketplace facilitator handles tax collection at runtime.
 */
export class TaxJarClient {
  constructor(
    private readonly opts: { apiKey: string; baseUrl?: string } = { apiKey: '' },
  ) {}

  async checkNexus(_organizationId: string) {
    return { jurisdictions: [] };
  }
}
