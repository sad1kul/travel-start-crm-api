import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { PROVIDER_TOKEN } from '../providers/providers.module';
import type { ProviderAdapter } from '../providers/interfaces/provider-adapter.interface';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { DateChangeConfirmDto, DateChangeOptionsDto } from './dto/date-change-options.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class DateChangeService {
  constructor(
    @Inject(PROVIDER_TOKEN) private readonly provider: ProviderAdapter,
    private readonly db: InMemoryDatabaseService,
  ) {}

  listOptions(pnrId: string, dto: DateChangeOptionsDto) {
    return this.provider.searchFlights({
      origin: dto.origin,
      destination: dto.destination,
      departAt: dto.departAt,
    });
  }

  preview(pnrId: string) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === pnrId);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    return this.provider.repriceForChange(pnr.locator);
  }

  confirm(pnrId: string, dto: DateChangeConfirmDto) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === pnrId);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }

    const pricing = this.provider.repriceForChange(pnr.locator);
    const existingTickets = this.db.snapshot.tickets.filter((ticket) => ticket.pnrId === pnrId);
    const nowIso = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));

    existingTickets.forEach((ticket) => {
      ticket.status = 'exchanged';
    });

    const newTickets = existingTickets.map((oldTicket) => {
      const newTicket = {
        id: uuid(),
        pnrId,
        number: `162${Math.random().toString().slice(2, 11)}`,
        status: 'open' as const,
        issuedAt: nowIso,
        exchangedFromId: oldTicket.id,
      };
      this.db.snapshot.tickets.push(newTicket);
      return newTicket;
    });

    pnr.status = 'exchanged';
    pnr.updatedAt = nowIso;

    this.db.snapshot.invoices.push({
      id: uuid(),
      pnrId,
      number: `INV-${Math.random().toString().slice(2, 6).toUpperCase()}`,
      total: pricing.newTotal,
      currency: pricing.currency,
      pdfPath: undefined,
    });

    this.db.snapshot.audits.push({
      id: uuid(),
      actorId: undefined,
      action: 'DATE_CHANGE_CONFIRM',
      entityType: 'PNR',
      entityId: pnrId,
      diff: {
        itineraryId: dto.itineraryId,
        paymentMethod: dto.paymentMethod,
        pricing,
      },
      createdAt: nowIso,
    });

    return {
      locator: pnr.locator,
      pricing,
      tickets: newTickets,
      status: pnr.status,
    };
  }
}
