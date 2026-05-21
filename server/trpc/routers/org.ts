import { router, protectedProcedure } from '../trpc';

export const orgRouter = router({
  current: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.organization.findUnique({
      where: { id: ctx.session.user.organizationId },
    });
  }),
  marketplaceAccounts: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.marketplaceAccount.findMany({
      where: { organizationId: ctx.session.user.organizationId },
      orderBy: [{ provider: 'asc' }, { region: 'asc' }],
    });
  }),
  warehouses: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.warehouse.findMany({
      where: { organizationId: ctx.session.user.organizationId, active: true },
      orderBy: { code: 'asc' },
    });
  }),
});
