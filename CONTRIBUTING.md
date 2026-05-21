# Contributing

## Workflow

1. Create a feature branch off `main`: `feat/<module>` or `fix/<issue>`.
2. Make your change. Add tests when fixing bugs or adding behaviour you want
   to lock in.
3. Run the full check locally:
   ```bash
   npm run lint
   npm run typecheck
   npx prisma validate
   npm run build
   ```
4. Commit using Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`,
   `refactor:`, `test:`).
5. Open a PR. CI must be green and at least one review is required before
   squash-merging into `main`.

## Code style

- Prettier (2-space, single quote, trailing comma all). Configured in
  `.prettierrc.json`.
- ESLint with Next + Prettier. Run `npm run lint -- --fix` to auto-fix.
- TypeScript strict + `noUncheckedIndexedAccess`. No implicit `any`.

## Naming

- Files: `kebab-case.ts` (`order-router.ts`, `daily-fx-rates.ts`).
- Components: `PascalCase` (`OrdersTable.tsx`).
- Functions / variables: `camelCase`.
- DB tables / columns: `snake_case` (mapped from PascalCase Prisma models via
  `@@map` / `@map`).
- Currency codes: ISO 4217 uppercase.

## Money

Always use `Money` from `lib/money.ts`. Storing money as `BigInt` cents in the
DB and converting at the edges prevents floating-point bugs.

## Adding a new marketplace adapter

See `docs/marketplace-integration.md`.

## Adding a new background job

1. Add an event type to `inngest/client.ts` (`Events` mapped record).
2. Create a new function file under `inngest/functions/`.
3. Register the function in `app/api/inngest/route.ts`.
4. Use `step.run` and `step.sleep` so retries are safe.

## Database changes

1. Edit `prisma/schema.prisma`.
2. `npx prisma migrate dev --name <change>` to generate migration.
3. Commit both the schema and the new migration folder.
4. Update `prisma/seed.ts` if seed data should reflect the change.

## Adding a tRPC route

1. Add a new file to `server/trpc/routers/<domain>.ts`.
2. Mount it in `server/trpc/routers/_app.ts`.
3. Use `protectedProcedure` for any route that requires auth.
4. Validate input with Zod.
