export type UserRole = 'admin' | 'agent' | 'ops' | 'viewer';

export interface Permission {
  id: string;
  code: string;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  permissions: string[];
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Traveler {
  id: string;
  customerId: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  email?: string;
  phone?: string;
}

export interface Pnr {
  id: string;
  locator: string;
  status: 'active' | 'ticketed' | 'cancelled' | 'pending' | 'exchanged';
  customerId: string;
  agencyId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ItinerarySegment {
  id: string;
  pnrId: string;
  origin: string;
  destination: string;
  departAt: string;
  arriveAt: string;
  carrier: string;
  flightNo: string;
  bookingClass: string;
  status: 'confirmed' | 'changed' | 'cancelled';
}

export interface Fare {
  id: string;
  pnrId: string;
  currency: string;
  baseAmount: number;
  taxes: Record<string, number>;
  fareBasis: string;
  rules: Record<string, unknown>;
}

export interface Ticket {
  id: string;
  pnrId: string;
  number: string;
  status: 'open' | 'exchanged' | 'refunded';
  issuedAt: string;
  exchangedFromId?: string;
}

export interface Payment {
  id: string;
  pnrId: string;
  amount: number;
  currency: string;
  method: 'card' | 'eft' | 'cash';
  reference: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  pnrId: string;
  number: string;
  total: number;
  currency: string;
  pdfPath?: string;
}

export interface QueueItem {
  id: string;
  kind: 'ticketing' | 'schedule-change' | 'awaiting-payment' | 'documents';
  refId: string;
  status: 'new' | 'in-progress' | 'done';
  assigneeId?: string;
  slaAt: string;
  pnrId?: string;
}

export interface Note {
  id: string;
  entityType: string;
  entityId: string;
  body: string;
  authorId: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  entityType: string;
  entityId: string;
  path: string;
  filename: string;
  mime: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId?: string;
  action: string;
  entityType: string;
  entityId: string;
  diff: Record<string, unknown>;
  createdAt: string;
}

export interface ProviderSchedule {
  origin: string;
  destination: string;
  departAt: string;
  arriveAt: string;
  carrier: string;
  flightNo: string;
  bookingClass: string;
  currency: string;
  amount: number;
}
