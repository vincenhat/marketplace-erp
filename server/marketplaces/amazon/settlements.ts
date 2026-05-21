import type { AmazonSpApiClient } from './client';
import type { SettlementReportMeta } from '../types';

export async function listSettlementReports(
  _client: AmazonSpApiClient,
  _since: Date,
): Promise<SettlementReportMeta[]> {
  // Phase 1 placeholder.
  return [];
}

export async function downloadSettlementCsv(
  _client: AmazonSpApiClient,
  _reportId: string,
): Promise<string> {
  // Phase 1 placeholder.
  return '';
}
