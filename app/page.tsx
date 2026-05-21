import Link from 'next/link';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId } = await auth();
  if (userId) {
    redirect('/overview');
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Marketplace ERP</h1>
      <p className="text-muted-foreground max-w-xl text-base">
        Operational source of truth for cross-border Amazon &amp; Walmart sellers.
        Orders, inventory, settlements, multi-currency accounting, all in one
        place.
      </p>
      <div className="flex gap-3">
        <Link
          href="/sign-in"
          className="bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="rounded-md border px-4 py-2 text-sm font-medium"
        >
          Create account
        </Link>
      </div>
    </main>
  );
}
