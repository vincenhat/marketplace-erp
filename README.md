# Marketplace ERP

Custom ERP for cross-border e-commerce on Amazon and Walmart (US/CA/MX).
Operational source of truth for orders, inventory, settlements, and
multi-currency accounting. QuickBooks Online is the downstream destination for
GAAP financials; TaxJar handles sales tax filing.

## Stack

- **Framework**: Next.js 16 (App Router) + TypeScript strict
- **API layer**: tRPC v11 (type-safe end-to-end)
- **ORM**: Prisma + PostgreSQL (Neon)
- **Auth**: Clerk
- **Authorization**: CASL (RBAC)
- **Workflow engine**: Inngest (durable execution for long-running jobs)
- **UI**: Tailwind v4 + shadcn/ui + Recharts
- **Realtime**: Pusher
- **Storage**: Cloudflare R2

## Quick start

```bash
# 1. Install
npm install

# 2. Copy env template and fill in real values
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS/Linux

# 3. Push schema to Neon
npm run prisma:generate
npx prisma migrate dev --name init

# 4. Seed sample data
npm run db:seed

# 5. Run dev server
npm run dev
```

## Required services (Phase 1)

| Service | Why | How |
|---|---|---|
| **Clerk** | Auth | dashboard.clerk.com → New Application |
| **Neon** | Postgres | console.neon.tech → New Project |
| **Inngest** | Background jobs | app.inngest.com → New App |
| **Vercel** | Hosting | `vercel link` |

Phase 2+ services (Amazon SP-API, Walmart, QBO, TaxJar) are wired but
disabled until credentials are added — see `marketplace-erp-brief.md`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build (runs `prisma generate` first) |
| `npm run lint` | ESLint (Next + Prettier configs) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run prisma:migrate` | Create + apply migrations |
| `npm run db:seed` | Seed sample data (org, COA, FX rates) |
| `npm run inngest:dev` | Start Inngest dev server |

## Project layout

See `ARCHITECTURE.md` for the full layer diagram.

```
app/
  (auth)/              Sign-in / sign-up (Clerk)
  (dashboard)/         Operator UI (overview, orders, settlements, ...)
  api/
    trpc/[trpc]/       tRPC HTTP adapter
    inngest/           Inngest webhook
    webhooks/          Marketplace + QBO inbound events
prisma/                Schema + seed
server/
  trpc/                Routers, context
  marketplaces/        Amazon / Walmart adapters
  integrations/        QBO / TaxJar / FX clients
  db.ts                Prisma client
  auth.ts              Session resolver (Clerk -> DB user)
inngest/
  client.ts            Typed Inngest client
  functions/           Background job definitions
lib/
  abilities.ts         CASL RBAC
  money.ts             Money value object (BIGINT cents)
  fx.ts                FX conversion helpers
  trpc/                Client + React provider
components/
  ui/                  shadcn primitives
  layout/              Sidebar, header
```

## Conventions

- **Money**: BIGINT cents, helper `Money` value object. Never floats.
- **Currency**: ISO 4217 uppercase ('USD', 'CAD', 'MXN').
- **Files**: kebab-case files, PascalCase components, camelCase functions.
- **DB**: snake_case tables/columns via Prisma `@@map` / `@map`.
- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:`, ...).

See `CONTRIBUTING.md` for contribution flow.

## Deploy

See `DEPLOY.md`.

## Documentation

- `ARCHITECTURE.md` — layered architecture + data flow
- `docs/double-entry.md` — double-entry bookkeeping rules
- `docs/marketplace-integration.md` — adapter pattern
- `docs/qbo-sync.md` — QBO sync flow
- `docs/multi-currency.md` — FX handling rules
