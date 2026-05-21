import { router, protectedProcedure } from '../trpc';

export const settlementRouter = router({
  list: protectedProcedure.query(async () => {
    return [] as Array<{ id: string; periodStart: Date; periodEnd: Date }>;
  }),
});
