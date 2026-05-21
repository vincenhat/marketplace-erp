import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { TRPCReactProvider } from '@/lib/trpc/react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Marketplace ERP',
  description:
    'Operational ERP for cross-border e-commerce on Amazon and Walmart (US/CA/MX).',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="min-h-screen antialiased">
          <TRPCReactProvider>{children}</TRPCReactProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
