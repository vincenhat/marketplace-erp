# Double-entry bookkeeping

Every business event becomes one `JournalEntry` with two or more
`JournalLine`s where total debits = total credits (in USD cents). We never
store "revenue" or "fee" as a column on an operational table — those numbers
are derived from `journal_lines`.

## Common patterns

### Order shipped — $100 sale, $40 COGS, $15 referral fee, $5 FBA fee

```
DR Accounts Receivable - Amazon    $100.00
   CR Sales Revenue                  $100.00
DR COGS                            $40.00
   CR Inventory                      $40.00
DR Marketplace Fees - Referral     $15.00
DR Marketplace Fees - FBA          $5.00
   CR Accounts Receivable - Amazon   $20.00
```

### Settlement received — $80 net to bank

```
DR Cash - Operating                $80.00
   CR Accounts Receivable - Amazon   $80.00
```

### Refund — $25 partial refund, inventory back to FBA

```
DR Refunds & Returns               $25.00
   CR Accounts Receivable - Amazon   $25.00
DR Inventory                       $10.00     (refunded item cost)
   CR COGS                           $10.00
```

### Multi-currency order — €50 sale (EUR), 1 EUR = 1.10 USD on order date

```
DR Accounts Receivable - Amazon    $55.00     (USD)
   CR Sales Revenue                  $55.00
```

When the settlement clears at 1 EUR = 1.08 USD:

```
DR Cash                            $54.00
DR FX Loss - Realized              $1.00
   CR Accounts Receivable            $55.00
```

## Rules

1. Every `JournalEntry` must balance (sum of debits == sum of credits in
   cents). Add a DB-level check constraint or validate in app layer.
2. Always store amounts in **USD cents** on `journal_lines`. Native amount
   stays on the source row (e.g. `orders.buyer_total_cents` +
   `orders.buyer_currency`).
3. `JournalEntry.sourceType` + `sourceId` link back to the operational row.
   This is how reconciliation catches missing entries.
4. Never hand-edit a posted entry. To correct, post a reversing entry.
