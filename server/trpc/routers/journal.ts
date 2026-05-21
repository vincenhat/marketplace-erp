import { router, protectedProcedure } from '../trpc';

export const journalRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.journalEntry.findMany({
      where: { organizationId: ctx.session.user.organizationId },
      orderBy: { date: 'desc' },
      take: 50,
      include: { lines: { include: { account: true } } },
    });
  }),
});
