# Architecture

## High-level layers

```
┌────────────────────────────────────────────────────────────────┐
│  UI (Next.js App Router, Server Components + Client Islands)   │
│  - app/(auth)/  app/(dashboard)/                               │
└────────────────┬───────────────────────────────────────────────┘
                 │ tRPC (HTTP, superjson)
┌────────────────▼───────────────────────────────────────────────┐
│  Application layer (server/trpc/)                              │
│  - Routers per domain (org, product, order, settlement, ...)   │
│  - CASL ability checks per procedure                           │
└────────────────┬───────────────────────────────────────────────┘
                 │ Prisma
┌────────────────▼───────────────────────────────────────────────┐
│  Domain & persistence (Postgres / Neon)                        │
│  - Org, User, Marketplace, Warehouse                           │
│  - Catalog, Inventory, Orders, Settlements                     │
│  - Accounting (Account, JournalEntry, JournalLine)             │
│  - FX rates, Audit log                                         │
└────────────────┬───────────────────────────────────────────────┘
                 │ Inngest events
┌────────────────▼───────────────────────────────────────────────┐
│  Workflow engine (Inngest functions)                           │
│  - daily-fx-rates, sync-amazon-orders, pull-amazon-settlement  │
│  - reconcile-settlement, sync-qbo, cashflow-forecast           │
└────────────────┬───────────────────────────────────────────────┘
                 │ Adapters
┌────────────────▼───────────────────────────────────────────────┐
│  External systems                                              │
│  - Amazon SP-API, Walmart Marketplace API                      │
│  - QuickBooks Online, TaxJar                                   │
│  - OpenExchangeRates, Pusher, R2                               │
└────────────────────────────────────────────────────────────────┘
```

## Source-of-truth boundaries

| Concern | Source of truth | Notes |
|---|---|---|
| Orders, inventory, fees, COGS | Postgres (this app) | Operational ERP |
| GAAP financials, tax filing | QuickBooks Online | One-way sync from ERP each night |
| Sales tax calc + filing | TaxJar | Marketplace facilitator already collects |
| FX rates | OpenExchangeRates → Postgres | Cached daily at 02:00 UTC |
| Auth identity | Clerk | Mirrored in `users` table |

## Data flow: order shipped on Amazon US

```
SP-API SQS notification
   ↓
/api/webhooks/amazon (verifies signature)
   ↓ inngest.send('amazon.orders.sync-requested', { ... })
Inngest function: amazon.sync-orders
   ↓ idempotent upsert by marketplaceOrderId
Postgres: orders, order_items
   ↓ on shipment confirmed
Domain service: createJournalEntryForShipment(order)
   ↓
Postgres: journal_entries + journal_lines (debit/credit balanced)
   ↓ nightly batch
Inngest function: qbo.daily-sync
   ↓ syncStatus=PENDING -> SYNCED
QBO: Journal Entry created
```

## Multi-tenancy

Every row that belongs to a tenant carries `organizationId`. tRPC procedures
enforce this via `protectedProcedure` + `ctx.session.user.organizationId`.
There is no row-level security in Postgres yet — application-level checks
suffice for a single-org install. If we open this up to multi-org tenants in
the future, switch to Postgres RLS.

## Idempotency rules

- Marketplace order syncs upsert by `(marketplaceAccountId, marketplaceOrderId)`.
- Settlement parsing upserts by `(settlementId, lineNumber)`.
- Inngest events carry an `id` so a duplicate webhook does not double-process.
- Journal entry creation checks `(sourceType, sourceId)` before inserting.

## Audit trail

Every mutation that changes financial state writes to `audit_logs` with
`{ before, after }` snapshots. Read paths do not write audit rows.
