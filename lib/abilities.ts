import {
  AbilityBuilder,
  PureAbility,
  type AbilityClass,
} from '@casl/ability';

/**
 * Subjects the ability layer can reason about. Keep this list aligned with
 * Prisma model names so we can use string-based subject references when
 * convenient.
 */
export type AppSubject =
  | 'all'
  | 'Organization'
  | 'User'
  | 'MarketplaceAccount'
  | 'Warehouse'
  | 'Product'
  | 'Listing'
  | 'Order'
  | 'PurchaseOrder'
  | 'Settlement'
  | 'JournalEntry'
  | 'Account'
  | 'TaxFiling'
  | 'AuditLog';

export type AppAction =
  | 'manage'
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'sync';

export type AppAbility = PureAbility<[AppAction, AppSubject]>;

const AppAbility = PureAbility as AbilityClass<AppAbility>;

export type Role = 'owner' | 'admin' | 'finance' | 'ops' | 'viewer';

export function defineAbilitiesFor(role: Role): AppAbility {
  const { can, build } = new AbilityBuilder(AppAbility);

  switch (role) {
    case 'owner':
    case 'admin':
      can('manage', 'all');
      break;
    case 'finance':
      can('read', 'all');
      can(['create', 'update'], 'JournalEntry');
      can(['create', 'update'], 'Account');
      can(['read', 'sync'], 'Settlement');
      can(['read'], 'TaxFiling');
      break;
    case 'ops':
      can('read', 'all');
      can(['create', 'update'], 'Product');
      can(['create', 'update'], 'Listing');
      can(['create', 'update'], 'PurchaseOrder');
      can(['read', 'update', 'sync'], 'Order');
      break;
    case 'viewer':
    default:
      can('read', 'all');
      break;
  }

  return build();
}
