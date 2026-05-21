import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';
import { prisma } from '@/server/db';
import { getSessionContext, type SessionContext } from '@/server/auth';

export interface Context {
  session: SessionContext;
  prisma: typeof prisma;
  headers: Headers;
}

export async function createTRPCContext(
  opts: FetchCreateContextFnOptions,
): Promise<Context> {
  const session = await getSessionContext();
  return {
    session,
    prisma,
    headers: opts.req.headers,
  };
}
