# Deploy

## Production stack

- Hosting: **Vercel** (Pro)
- Database: **Neon Postgres** (Pro)
- Auth: **Clerk**
- Background jobs: **Inngest Cloud**
- Realtime: **Pusher**
- Storage: **Cloudflare R2**

## First-time deploy

### 1. Provision external services

| Service | Action |
|---|---|
| GitHub | Repo created via `gh repo create` |
| Vercel | `vercel link` — choose team, accept project name |
| Neon | Create project, copy `DATABASE_URL` and `DIRECT_URL` |
| Clerk | New Application, copy publishable + secret keys |
| Inngest | New App, copy `INNGEST_EVENT_KEY` + `INNGEST_SIGNING_KEY` |

### 2. Set Vercel env vars

```bash
vercel env add DATABASE_URL production
vercel env add DIRECT_URL production
vercel env add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY production
vercel env add CLERK_SECRET_KEY production
vercel env add CLERK_WEBHOOK_SECRET production
vercel env add INNGEST_EVENT_KEY production
vercel env add INNGEST_SIGNING_KEY production
vercel env add NEXT_PUBLIC_APP_URL production
```

Repeat for the **preview** environment if you want preview deploys to be
runnable.

### 3. Apply migrations

```bash
DATABASE_URL="<neon-pooled-url>" \
DIRECT_URL="<neon-direct-url>" \
npx prisma migrate deploy
```

### 4. Deploy

```bash
vercel deploy --prod
```

### 5. Wire webhooks

- Clerk: dashboard → webhooks → endpoint `https://<deployed-url>/api/webhooks/clerk`.
  (Wire the actual route once the user-sync workflow lands.)
- Inngest: dashboard → app → endpoint
  `https://<deployed-url>/api/inngest`. Inngest auto-detects functions on
  first sync.
- Amazon SP-API: SNS topic → SQS queue → Lambda forwarder pointing at
  `https://<deployed-url>/api/webhooks/amazon`. Wire when SP-API credentials
  arrive in Phase 1.

### 6. Smoke test

```bash
curl https://<deployed-url>/api/health
```

Should return `{ "ok": true }`.

## Rollback

`vercel rollback` to revert to the previous deployment. Database migrations
are forward-only — if you need to revert a schema change, write a new
migration.
