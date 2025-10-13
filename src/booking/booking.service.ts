import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { PROVIDER_TOKEN } from '../providers/providers.module';
import type { ProviderAdapter } from '../providers/interfaces/provider-adapter.interface';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { BookingCreateDto } from './dto/booking-create.dto';
import { BookingIssueDto } from './dto/booking-issue.dto';
import { BookingPriceDto } from './dto/booking-price.dto';
import { BookingSearchDto } from './dto/booking-search.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class BookingService {
  constructor(
    @Inject(PROVIDER_TOKEN) private readonly provider: ProviderAdapter,
    private readonly db: InMemoryDatabaseService,
  ) {}

  search(dto: BookingSearchDto) {
    return this.provider.searchFlights({
      origin: dto.origin,
      destination: dto.destination,
      departAt: dto.departAt,
    });
  }

  price(dto: BookingPriceDto) {
    return this.provider.priceItinerary(dto.itineraryId);
  }

  create(dto: BookingCreateDto) {
    const nowIso = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    const pnrId = uuid();
    const locator = `BK${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const pnr = {
      id: pnrId,
      locator,
      status: 'pending' as const,
      customerId: dto.customerId,
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    this.db.snapshot.pnrs.push(pnr);

    dto.segments.forEach((segment) => {
      this.db.snapshot.segments.push({
        id: uuid(),
        pnrId,
        origin: segment.origin,
        destination: segment.destination,
        departAt: segment.departAt,
        arriveAt: segment.arriveAt,
        carrier: segment.carrier,
        flightNo: segment.flightNo,
        bookingClass: segment.bookingClass,
        status: 'confirmed',
      });
    });

    return {
      locator,
      pnrId,
      status: 'pending',
    };
  }

  issue(dto: BookingIssueDto) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === dto.pnrId);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    const issuedTickets = this.provider.issueTickets(pnr.locator);
    issuedTickets.forEach((number) => {
      this.db.snapshot.tickets.push({
        id: uuid(),
        pnrId: pnr.id,
        number,
        status: 'open',
        issuedAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')),
        exchangedFromId: undefined,
      });
    });
    pnr.status = 'ticketed';
    pnr.updatedAt = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    return {
      locator: pnr.locator,
      tickets: issuedTickets,
      status: pnr.status,
    };
  }
}
