import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import {
  Attachment,
  AuditLog,
  Customer,
  Fare,
  Invoice,
  ItinerarySegment,
  Note,
  Payment,
  Pnr,
  QueueItem,
  Ticket,
  Traveler,
  User,
} from '../common/interfaces/entities';
import { hashSync } from 'bcryptjs';
import { toIsoString } from '../common/utils/datetime.util';

export interface InMemoryData {
  users: User[];
  customers: Customer[];
  travelers: Traveler[];
  pnrs: Pnr[];
  segments: ItinerarySegment[];
  fares: Fare[];
  tickets: Ticket[];
  payments: Payment[];
  invoices: Invoice[];
  notes: Note[];
  attachments: Attachment[];
  queues: QueueItem[];
  audits: AuditLog[];
}

@Injectable()
export class InMemoryDatabaseService {
  private readonly data: InMemoryData;

  constructor() {
    this.data = this.buildSeedData();
  }

  get snapshot(): InMemoryData {
    return this.data;
  }

  private buildSeedData(): InMemoryData {
    const now = DateTime.now().setZone('Africa/Johannesburg');
    const users: User[] = [
      {
        id: uuid(),
        email: 'admin@travelcrm.test',
        passwordHash: hashSync('admin123', 10),
        firstName: 'Ada',
        lastName: 'Admin',
        role: 'admin',
        permissions: ['*'],
      },
      {
        id: uuid(),
        email: 'agent@travelcrm.test',
        passwordHash: hashSync('agent123', 10),
        firstName: 'Alex',
        lastName: 'Agent',
        role: 'agent',
        permissions: ['booking', 'pnr', 'payments', 'queues'],
      },
    ];

    const customers: Customer[] = [
      {
        id: uuid(),
        name: 'Umbrella Holdings',
        email: 'travel@umbrella.example',
        phone: '+27115550000',
        createdAt: toIsoString(now.minus({ days: 90 })),
        updatedAt: toIsoString(now.minus({ days: 1 })),
      },
      {
        id: uuid(),
        name: 'Kinetic Ventures',
        email: 'info@kinetic.example',
        phone: '+27115550011',
        createdAt: toIsoString(now.minus({ days: 40 })),
        updatedAt: toIsoString(now.minus({ days: 2 })),
      },
    ];

    const travelers: Traveler[] = [
      {
        id: uuid(),
        customerId: customers[0].id,
        firstName: 'Nomsa',
        lastName: 'Mokoena',
        birthDate: now.minus({ years: 32 }).toISODate() ?? undefined,
        email: 'nomsa.mokoena@example.com',
        phone: '+27820000001',
      },
      {
        id: uuid(),
        customerId: customers[0].id,
        firstName: 'Kabelo',
        lastName: 'Mokoena',
        birthDate: now.minus({ years: 35 }).toISODate() ?? undefined,
        email: 'kabelo.mokoena@example.com',
        phone: '+27820000002',
      },
      {
        id: uuid(),
        customerId: customers[1].id,
        firstName: 'Lerato',
        lastName: 'Nkosi',
        birthDate: now.minus({ years: 28 }).toISODate() ?? undefined,
        email: 'lerato.nkosi@example.com',
        phone: '+27820000003',
      },
    ];

    const pnrs: Pnr[] = [
      {
        id: uuid(),
        locator: 'PNR123',
        status: 'ticketed',
        customerId: customers[0].id,
        agencyId: undefined,
        createdAt: toIsoString(now.minus({ days: 7 })),
        updatedAt: toIsoString(now.minus({ days: 1 })),
      },
      {
        id: uuid(),
        locator: 'PNR456',
        status: 'active',
        customerId: customers[1].id,
        agencyId: undefined,
        createdAt: toIsoString(now.minus({ days: 3 })),
        updatedAt: toIsoString(now.minus({ hours: 6 })),
      },
    ];

    const segments: ItinerarySegment[] = [
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        origin: 'JNB',
        destination: 'CPT',
        departAt: toIsoString(now.plus({ days: 10 }).set({ hour: 9, minute: 35 })),
        arriveAt: toIsoString(now.plus({ days: 10 }).set({ hour: 11, minute: 45 })),
        carrier: 'SA',
        flightNo: 'SA317',
        bookingClass: 'Y',
        status: 'confirmed',
      },
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        origin: 'CPT',
        destination: 'JNB',
        departAt: toIsoString(now.plus({ days: 14 }).set({ hour: 16, minute: 20 })),
        arriveAt: toIsoString(now.plus({ days: 14 }).set({ hour: 18, minute: 25 })),
        carrier: 'SA',
        flightNo: 'SA332',
        bookingClass: 'Y',
        status: 'confirmed',
      },
      {
        id: uuid(),
        pnrId: pnrs[1].id,
        origin: 'JNB',
        destination: 'PLZ',
        departAt: toIsoString(now.plus({ days: 5 }).set({ hour: 7, minute: 15 })),
        arriveAt: toIsoString(now.plus({ days: 5 }).set({ hour: 9, minute: 5 })),
        carrier: 'BA',
        flightNo: 'BA6411',
        bookingClass: 'M',
        status: 'confirmed',
      },
    ];

    const fares: Fare[] = [
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        currency: 'ZAR',
        baseAmount: 3200,
        taxes: { YQ: 450, ZS: 120 },
        fareBasis: 'YLEX',
        rules: { changePenalty: 650 },
      },
      {
        id: uuid(),
        pnrId: pnrs[1].id,
        currency: 'ZAR',
        baseAmount: 2400,
        taxes: { YQ: 400, ZS: 110 },
        fareBasis: 'MLEX',
        rules: { changePenalty: 500 },
      },
    ];

    const tickets: Ticket[] = [
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        number: '1612345678901',
        status: 'open',
        issuedAt: toIsoString(now.minus({ days: 6 })),
        exchangedFromId: undefined,
      },
      {
        id: uuid(),
        pnrId: pnrs[1].id,
        number: '1612345678902',
        status: 'open',
        issuedAt: toIsoString(now.minus({ days: 2 })),
        exchangedFromId: undefined,
      },
    ];

    const payments: Payment[] = [
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        amount: 3770,
        currency: 'ZAR',
        method: 'card',
        reference: 'PAY-001',
        createdAt: toIsoString(now.minus({ days: 6 })),
      },
    ];

    const invoices: Invoice[] = [
      {
        id: uuid(),
        pnrId: pnrs[0].id,
        number: 'INV-001',
        total: 3770,
        currency: 'ZAR',
        pdfPath: undefined,
      },
    ];

    const notes: Note[] = [
      {
        id: uuid(),
        entityType: 'PNR',
        entityId: pnrs[0].id,
        body: 'Customer prefers morning flights.',
        authorId: users[1].id,
        createdAt: toIsoString(now.minus({ days: 5 })),
      },
    ];

    const attachments: Attachment[] = [];

    const queues: QueueItem[] = [
      {
        id: uuid(),
        kind: 'schedule-change',
        refId: pnrs[0].locator,
        status: 'new',
        assigneeId: undefined,
        slaAt: toIsoString(now.plus({ hours: 12 })),
        pnrId: pnrs[0].id,
      },
      {
        id: uuid(),
        kind: 'awaiting-payment',
        refId: pnrs[1].locator,
        status: 'new',
        assigneeId: undefined,
        slaAt: toIsoString(now.plus({ hours: 24 })),
        pnrId: pnrs[1].id,
      },
    ];

    const audits: AuditLog[] = [
      {
        id: uuid(),
        actorId: users[1].id,
        action: 'PNR_CREATED',
        entityType: 'PNR',
        entityId: pnrs[0].id,
        diff: { locator: pnrs[0].locator },
        createdAt: toIsoString(now.minus({ days: 7 })),
      },
    ];

    return {
      users,
      customers,
      travelers,
      pnrs,
      segments,
      fares,
      tickets,
      payments,
      invoices,
      notes,
      attachments,
      queues,
      audits,
    };
  }
}
