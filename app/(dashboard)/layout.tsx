import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { SidebarNav } from '@/components/layout/sidebar-nav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-[color:var(--color-muted)]/30 p-4">
        <Link
          href="/overview"
          className="mb-6 block text-lg font-semibold tracking-tight"
        >
          Marketplace ERP
        </Link>
        <SidebarNav />
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-end border-b px-6">
          <UserButton afterSignOutUrl="/" />
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
