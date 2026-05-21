'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/overview', label: 'Overview' },
  { href: '/products', label: 'Products' },
  { href: '/inventory', label: 'Inventory' },
  { href: '/orders', label: 'Orders' },
  { href: '/purchasing', label: 'Purchasing' },
  { href: '/settlements', label: 'Settlements' },
  { href: '/accounting', label: 'Accounting' },
  { href: '/tax', label: 'Tax' },
  { href: '/reports', label: 'Reports' },
  { href: '/integrations', label: 'Integrations' },
  { href: '/settings', label: 'Settings' },
] as const;

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const active = pathname?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]'
                : 'hover:bg-[color:var(--color-accent)]',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
