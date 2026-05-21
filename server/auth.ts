import { auth } from '@clerk/nextjs/server';
import { prisma } from './db';
import { defineAbilitiesFor, type AppAbility, type Role } from '@/lib/abilities';

export interface SessionUser {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  role: Role;
  organizationId: string;
}

export interface SessionContext {
  user: SessionUser | null;
  ability: AppAbility;
}

/**
 * Resolve the authenticated user (if any) from Clerk and load the matching DB
 * row. Falls back to a viewer ability when not signed in.
 */
export async function getSessionContext(): Promise<SessionContext> {
  const { userId } = await auth();
  if (!userId) {
    return { user: null, ability: defineAbilitiesFor('viewer') };
  }

  const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (!dbUser) {
    return { user: null, ability: defineAbilitiesFor('viewer') };
  }

  const role = dbUser.role.toLowerCase() as Role;
  return {
    user: {
      id: dbUser.id,
      clerkId: dbUser.clerkId,
      email: dbUser.email,
      name: dbUser.name,
      role,
      organizationId: dbUser.organizationId,
    },
    ability: defineAbilitiesFor(role),
  };
}
