import { prisma } from '@/server/db';

/**
 * Push pending journal entries to QBO. Phase 5 placeholder.
 *  1. Fetch journal entries with sync_status=PENDING for org.
 *  2. Map account.qboAccountId per line.
 *  3. Call QboClient.createJournalEntry.
 *  4. Update sync_status, qbo_journal_id, qbo_synced_at.
 */
export async function syncJournalEntriesToQbo(organizationId: string) {
  const pending = await prisma.journalEntry.findMany({
    where: { organizationId, syncStatus: 'PENDING' },
    take: 50,
  });
  return { pendingCount: pending.length, synced: 0 };
}
