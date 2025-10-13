import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { ProviderSchedule } from '../../common/interfaces/entities';
import {
  PriceQuote,
  ProviderAdapter,
  ProviderBookingRequest,
  ProviderBookingResponse,
  ProviderRepriceResponse,
} from '../interfaces/provider-adapter.interface';
import { toIsoString } from '../../common/utils/datetime.util';

const MOCK_ROUTES: ProviderSchedule[] = [
  {
    origin: 'JNB',
    destination: 'CPT',
    departAt: toIsoString(DateTime.now().plus({ days: 10 }).set({ hour: 8, minute: 0 })),
    arriveAt: toIsoString(DateTime.now().plus({ days: 10 }).set({ hour: 10, minute: 10 })),
    carrier: 'SA',
    flightNo: 'SA303',
    bookingClass: 'Y',
    currency: 'ZAR',
    amount: 1800,
  },
  {
    origin: 'CPT',
    destination: 'JNB',
    departAt: toIsoString(DateTime.now().plus({ days: 14 }).set({ hour: 17, minute: 45 })),
    arriveAt: toIsoString(DateTime.now().plus({ days: 14 }).set({ hour: 19, minute: 55 })),
    carrier: 'SA',
    flightNo: 'SA322',
    bookingClass: 'Y',
    currency: 'ZAR',
    amount: 1700,
  },
];

@Injectable()
export class MockProviderService implements ProviderAdapter {
  searchFlights(query: { origin: string; destination: string; departAt: string }): ProviderSchedule[] {
    return MOCK_ROUTES.filter((route) =>
      route.origin === query.origin &&
      route.destination === query.destination,
    );
  }

  priceItinerary(itineraryId: string): PriceQuote {
    const total = MOCK_ROUTES.reduce((acc, route) => acc + route.amount, 0);
    return {
      currency: 'ZAR',
      baseAmount: total,
      taxes: { YQ: 480, ZS: 120 },
      total: total + 600,
    };
  }

  createPnr(request: ProviderBookingRequest): ProviderBookingResponse {
    return {
      locator: `MOCK${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      tickets: Array.from({ length: request.travelerCount }, () => `161${Math.random().toString().slice(2, 11)}`),
    };
  }

  issueTickets(pnrLocator: string): string[] {
    return [`161${pnrLocator.slice(-5)}001`, `161${pnrLocator.slice(-5)}002`];
  }

  repriceForChange(pnrLocator: string): ProviderRepriceResponse {
    const originalTotal = 3770;
    const newTotal = 4250;
    const penalty = 650;
    const taxDelta = 150;
    const residual = Math.max(0, originalTotal - newTotal - penalty - taxDelta);

    return {
      originalTotal,
      newTotal,
      penalty,
      taxDelta,
      residual,
      currency: 'ZAR',
    };
  }

  exchangeTickets(pnrLocator: string, ticketNumbers: string[]): string[] {
    return ticketNumbers.map(() => `162${uuid().slice(0, 10)}`);
  }
}
