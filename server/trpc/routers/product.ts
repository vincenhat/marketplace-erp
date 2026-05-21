import { router, protectedProcedure } from '../trpc';

/**
 * Catalog placeholder. Product / Variant / Listing models land in Phase 1
 * (Amazon US adapter). For now the router exposes empty queries so the UI can
 * be wired without errors.
 */
export const productRouter = router({
  list: protectedProcedure.query(async () => {
    return [] as Array<{ id: string; name: string; sku: string }>;
  }),
});
