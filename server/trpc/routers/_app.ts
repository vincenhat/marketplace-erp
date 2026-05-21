import { router } from '../trpc';
import { orgRouter } from './org';
import { productRouter } from './product';
import { listingRouter } from './listing';
import { orderRouter } from './order';
import { settlementRouter } from './settlement';
import { journalRouter } from './journal';

export const appRouter = router({
  org: orgRouter,
  product: productRouter,
  listing: listingRouter,
  order: orderRouter,
  settlement: settlementRouter,
  journal: journalRouter,
});

export type AppRouter = typeof appRouter;
