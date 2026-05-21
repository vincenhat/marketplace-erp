import { router, protectedProcedure } from '../trpc';

export const listingRouter = router({
  list: protectedProcedure.query(async () => {
    return [] as Array<{ id: string; asin: string }>;
  }),
});
