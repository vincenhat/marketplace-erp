import { router, protectedProcedure } from '../trpc';

export const orderRouter = router({
  list: protectedProcedure.query(async () => {
    return [] as Array<{ id: string; marketplaceOrderId: string }>;
  }),
});
