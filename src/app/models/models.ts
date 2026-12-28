export const ROLES = ['CUSTOMER', 'EMPLOYEE', 'MANAGER', 'ADMIN'] as const;
export type Role = (typeof ROLES)[number];

/** The management privileges staff can be given, named as the API names them. */
export const ASSIGNABLE_PERMISSIONS = [
  'bookings.read',
  'bookings.update',
  'bookings.delete',
  'photos.update',
  'photos.delete',
  'offers.create',
  'offers.update',
  'offers.delete',
  'services.create',
  'services.update',
  'services.delete',
  'content.update',
  'design.update',
  'users.read',
  'users.update',
  'users.block',
  'users.delete',
  'finances.read',
  'finances.update',
  'permissions.update',
] as const;

export type Permission = 'bookings.create' | (typeof ASSIGNABLE_PERMISSIONS)[number];

/** The roles whose privileges can be changed. */
export const EDITABLE_ROLES = ['MANAGER', 'EMPLOYEE'] as const;
export type EditableRole = (typeof EDITABLE_ROLES)[number];

/** How to reach a customer, and where. */
export interface Contact {
  phone: string;
  address: string;
}

/** The contact details are empty in accounts older than those fields. */
export interface User extends Contact {
  id: string;
  email: string;
  name: string;
  roles: Role[];
  emailVerified: boolean;
  /** What the user may do now. */
  permissions: Permission[];
  /** A staff member's own list; `null` follows the role. */
  customPermissions: Permission[] | null;
  bookingBlocked: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends LoginRequest, Contact {
  name: string;
}

export interface Appointment {
  id: string;
  date: string;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
}

export type CatalogKind = 'services' | 'offers';

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
}

/** An appointment's money, in cents; null until someone enters it. */
export interface Finance {
  id: string;
  date: string;
  note: string;
  status: Appointment['status'];
  customerName: string;
  /** Everything the customer pays, tax included. */
  priceCents: number | null;
  taxCents: number | null;
  spentCents: number | null;
  attended: boolean | null;
}

/** How often the site was opened on a day, and by how many browsers. */
export interface VisitDay {
  day: string;
  visitors: number;
  visits: number;
}

export type FinanceValue = { [K in 'priceCents' | 'taxCents' | 'spentCents']: number } & {
  attended: boolean;
};
