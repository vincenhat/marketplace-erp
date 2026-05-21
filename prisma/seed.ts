import { PrismaClient, UserRole, AccountType, FxSource, MarketplaceProvider, MarketplaceRegion, WarehouseKind } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Organization (LLC placeholder)
  const org = await prisma.organization.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Acme Cross-Border LLC',
      legalName: 'Acme Cross-Border LLC',
      baseCurrency: 'USD',
    },
  });
  console.log(`  ✓ Organization: ${org.name}`);

  // Owner user (placeholder — Clerk ID will be set on first sign-in)
  await prisma.user.upsert({
    where: { email: 'owner@acme.local' },
    update: {},
    create: {
      clerkId: 'placeholder-clerk-id',
      email: 'owner@acme.local',
      name: 'Acme Owner',
      role: UserRole.OWNER,
      organizationId: org.id,
    },
  });
  console.log('  ✓ Owner user');

  // Marketplace accounts (disabled — real credentials added later)
  const marketplaces = [
    {
      provider: MarketplaceProvider.AMAZON,
      region: MarketplaceRegion.US,
      marketplaceId: 'ATVPDKIKX0DER',
      label: 'Amazon US',
    },
    {
      provider: MarketplaceProvider.AMAZON,
      region: MarketplaceRegion.CA,
      marketplaceId: 'A2EUQ1WTGCTBG2',
      label: 'Amazon CA',
    },
    {
      provider: MarketplaceProvider.AMAZON,
      region: MarketplaceRegion.MX,
      marketplaceId: 'A1AM78C64UM0Y8',
      label: 'Amazon MX',
    },
    {
      provider: MarketplaceProvider.WALMART,
      region: MarketplaceRegion.US,
      marketplaceId: 'WALMART-US',
      label: 'Walmart US',
    },
  ];
  for (const m of marketplaces) {
    await prisma.marketplaceAccount.upsert({
      where: {
        organizationId_provider_region_marketplaceId: {
          organizationId: org.id,
          provider: m.provider,
          region: m.region,
          marketplaceId: m.marketplaceId,
        },
      },
      update: {},
      create: { ...m, organizationId: org.id, enabled: false },
    });
    console.log(`  ✓ MarketplaceAccount: ${m.label}`);
  }

  // Warehouses
  const warehouses = [
    { kind: WarehouseKind.FBA, code: 'FBA-US', name: 'Amazon FBA — US', country: 'US' },
    { kind: WarehouseKind.OWN, code: 'OWN-VAN', name: 'Vancouver — Own', country: 'CA' },
    { kind: WarehouseKind.THIRD_PARTY_LOGISTICS, code: '3PL-DAL', name: 'ShipBob Dallas', country: 'US' },
  ];
  for (const w of warehouses) {
    await prisma.warehouse.upsert({
      where: { organizationId_code: { organizationId: org.id, code: w.code } },
      update: {},
      create: { ...w, organizationId: org.id },
    });
    console.log(`  ✓ Warehouse: ${w.name}`);
  }

  // Chart of Accounts (US GAAP basics)
  const coa: Array<{ code: string; name: string; type: AccountType }> = [
    { code: '1000', name: 'Cash — Operating', type: AccountType.ASSET },
    { code: '1100', name: 'Accounts Receivable — Amazon', type: AccountType.ASSET },
    { code: '1101', name: 'Accounts Receivable — Walmart', type: AccountType.ASSET },
    { code: '1200', name: 'Inventory', type: AccountType.ASSET },
    { code: '1300', name: 'Prepaid Inventory (POs in transit)', type: AccountType.ASSET },
    { code: '2000', name: 'Accounts Payable', type: AccountType.LIABILITY },
    { code: '2100', name: 'Sales Tax Payable', type: AccountType.LIABILITY },
    { code: '3000', name: "Owner's Equity", type: AccountType.EQUITY },
    { code: '4000', name: 'Sales Revenue', type: AccountType.REVENUE },
    { code: '4100', name: 'Refunds & Returns (contra-revenue)', type: AccountType.REVENUE },
    { code: '5000', name: 'Cost of Goods Sold', type: AccountType.EXPENSE },
    { code: '5100', name: 'Marketplace Fees — Referral', type: AccountType.EXPENSE },
    { code: '5101', name: 'Marketplace Fees — FBA Fulfillment', type: AccountType.EXPENSE },
    { code: '5102', name: 'Marketplace Fees — Storage', type: AccountType.EXPENSE },
    { code: '5103', name: 'Marketplace Fees — Advertising', type: AccountType.EXPENSE },
    { code: '5200', name: 'Shipping & Freight (outbound)', type: AccountType.EXPENSE },
    { code: '5300', name: 'FX Gain/Loss — Realized', type: AccountType.EXPENSE },
    { code: '5301', name: 'FX Gain/Loss — Unrealized', type: AccountType.EXPENSE },
  ];
  for (const a of coa) {
    await prisma.account.upsert({
      where: { organizationId_code: { organizationId: org.id, code: a.code } },
      update: {},
      create: { ...a, organizationId: org.id },
    });
  }
  console.log(`  ✓ Chart of Accounts (${coa.length} accounts)`);

  // Sample exchange rates (today)
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const rates = [
    { currency: 'CAD', rate: 0.74 },
    { currency: 'MXN', rate: 0.058 },
    { currency: 'CNY', rate: 0.14 },
  ];
  for (const r of rates) {
    await prisma.exchangeRate.upsert({
      where: {
        currency_date_source: {
          currency: r.currency,
          date: today,
          source: FxSource.OPENEXCHANGERATES,
        },
      },
      update: {},
      create: { ...r, date: today, source: FxSource.OPENEXCHANGERATES },
    });
  }
  console.log(`  ✓ Exchange rates (${rates.length})`);

  console.log('✅ Seed complete');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
