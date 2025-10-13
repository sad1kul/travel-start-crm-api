import { Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import {
  Fare,
  ItinerarySegment,
  Pnr,
  Ticket,
} from '../common/interfaces/entities';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { CreatePnrDto, IssueTicketDto } from './dto/create-pnr.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class PnrService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  findAll(query: PaginationQueryDto & { status?: string; locator?: string; customerId?: string }) {
    const { status, locator, customerId, offset = 0, limit = 25 } = query;
    let items = [...this.db.snapshot.pnrs];
    if (status) {
      items = items.filter((pnr) => pnr.status === status);
    }
    if (locator) {
      items = items.filter((pnr) => pnr.locator.toLowerCase().includes(locator.toLowerCase()));
    }
    if (customerId) {
      items = items.filter((pnr) => pnr.customerId === customerId);
    }
    return items.slice(offset, offset + limit).map((pnr) => this.enrich(pnr));
  }

  findOne(id: string) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === id);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    return this.enrich(pnr);
  }

  create(dto: CreatePnrDto) {
    const nowIso = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    const pnr: Pnr = {
      id: uuid(),
      locator: dto.locator,
      status: (dto.status as Pnr['status']) ?? 'active',
      customerId: dto.customerId,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.db.snapshot.pnrs.push(pnr);

    dto.segments.forEach((segment) => {
      const seg: ItinerarySegment = {
        id: uuid(),
        pnrId: pnr.id,
        origin: segment.origin,
        destination: segment.destination,
        departAt: segment.departAt,
        arriveAt: segment.arriveAt,
        carrier: segment.carrier,
        flightNo: segment.flightNo,
        bookingClass: segment.bookingClass,
        status: 'confirmed',
      };
      this.db.snapshot.segments.push(seg);
    });

    return this.enrich(pnr);
  }

  issueTicket(id: string, dto: IssueTicketDto) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === id);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    const ticket: Ticket = {
      id: uuid(),
      pnrId: id,
      number: dto.ticketNumber ?? `161${Math.random().toString().slice(2, 11)}`,
      status: 'open',
      issuedAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')),
      exchangedFromId: undefined,
    };
    this.db.snapshot.tickets.push(ticket);
    pnr.status = 'ticketed';
    pnr.updatedAt = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    return this.enrich(pnr);
  }

  cancel(id: string) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === id);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    pnr.status = 'cancelled';
    pnr.updatedAt = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    return this.enrich(pnr);
  }

  private enrich(pnr: Pnr) {
    const segments = this.db.snapshot.segments.filter((segment) => segment.pnrId === pnr.id);
    const fares = this.db.snapshot.fares.filter((fare) => fare.pnrId === pnr.id);
    const tickets = this.db.snapshot.tickets.filter((ticket) => ticket.pnrId === pnr.id);
    return {
      ...pnr,
      segments,
      fares,
      tickets,
    };
  }
}
