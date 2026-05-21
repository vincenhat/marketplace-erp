# QuickBooks Online sync

## Mental model

- ERP is the **operational** source of truth (orders, fees, inventory, COGS).
- QBO is the **accounting** source of truth (P&L, BS, tax).
- Sync direction: **ERP → QBO**, one-way, batched nightly.

## Mapping

`Account.qbo_account_id` maps each ERP chart-of-accounts entry to its QBO
counterpart. We never auto-create QBO accounts — operators map them once
during onboarding through the integrations page.

Example mapping:

| ERP code | ERP name | QBO account |
|---|---|---|
| 1000 | Cash — Operating | Bank: Mercury Operating |
| 1100 | AR — Amazon | Other Current Asset: Amazon AR |
| 1200 | Inventory | Inventory Asset |
| 4000 | Sales Revenue | Income: Product Sales |
| 5000 | COGS | Cost of Goods Sold |
| 5100 | Marketplace Fees — Referral | Expense: Amazon Referral Fees |

## Sync flow

```
02:00 UTC nightly cron
  → Inngest: qbo.daily-sync
    1. Fetch journal_entries with sync_status=PENDING for org
    2. For each entry:
        a. Map line.account.qbo_account_id (skip if missing → mark FAILED)
        b. Build QBO Journal Entry payload
        c. Call QBO API
        d. On success: sync_status=SYNCED, qbo_journal_id, qbo_synced_at
        e. On failure: sync_status=SYNC_FAILED, sync_error=<message>
    3. Emit summary metric
```

## Failure handling

- API rate limit: respect QBO's burst limit (500/min). Inngest retry with
  exponential backoff handles transient errors.
- Missing account mapping: surface in the integrations UI. Do not retry
  automatically — operator must map first.
- Token refresh: QBO OAuth refresh tokens last 100 days. Refresh proactively
  on first call each day.

## Why nightly instead of real-time?

- QBO API rate limits make real-time risky at volume.
- Operators want to review the day's journal entries before they hit QBO.
- Failed entries are easier to triage in batch.

If real-time becomes necessary later, switch the cron to `every 15 minutes`
without changing the function logic.
