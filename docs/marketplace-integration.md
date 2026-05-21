# Marketplace integration

Adding a new marketplace (e.g. Shopify, eBay, TikTok Shop) is a 4-step task.

## 1. Implement the adapter

Create `server/marketplaces/<provider>/adapter.ts` and implement
`MarketplaceAdapter` (see `server/marketplaces/types.ts`).

```ts
export class ShopifyAdapter implements MarketplaceAdapter {
  readonly id = 'shopify';
  async fetchOrders(since: Date) { /* ... */ }
  async fetchInventory() { /* ... */ }
  async fetchSettlementReports(since: Date) { /* ... */ }
  async downloadSettlementCsv(reportId: string) { /* ... */ }
}
```

Keep the network client (`client.ts`) separate from the protocol mapping
(`orders.ts`, `inventory.ts`, `settlements.ts`) so we can swap SDKs without
rewriting business logic.

## 2. Add a webhook

`app/api/webhooks/<provider>/route.ts` should:

1. Verify the inbound signature.
2. Decode the payload.
3. Emit an Inngest event (`<provider>.orders.sync-requested`, etc.).

Never call business logic directly from the webhook — the Inngest function
handles retries.

## 3. Wire Inngest

1. Add events in `inngest/client.ts` under `Events`.
2. Add functions under `inngest/functions/` and register in
   `app/api/inngest/route.ts`.
3. Reuse the same domain services where possible (e.g. fee allocation, FX
   conversion). The adapter only translates external shapes into the common
   `MarketplaceOrder` / `MarketplaceInventoryLevel` types.

## 4. Add a `MarketplaceAccount` row

Either via the seed file for development or through the
`integrations` UI page (Phase 1+).

## Things to be careful about

- **Idempotency**: every adapter must produce a stable `marketplaceOrderId`
  so retries upsert instead of inserting duplicates.
- **Rate limits**: respect each provider's quotas. Use Inngest concurrency
  controls (`{ concurrency: { limit: 2 } }`) on hot functions.
- **Pagination**: fetch in batches with cursor or token-based pagination,
  not offset (which is unstable on busy stores).
- **Money**: parse fees and totals into BIGINT cents at the boundary. Never
  let a float reach the DB.
