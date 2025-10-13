import { ProviderSchedule } from '../../common/interfaces/entities';

export interface PriceQuote {
  currency: string;
  baseAmount: number;
  taxes: Record<string, number>;
  total: number;
}

export interface ProviderBookingRequest {
  travelerCount: number;
  origin: string;
  destination: string;
  departAt: string;
  returnAt?: string;
  cabin: string;
}

export interface ProviderBookingResponse {
  locator: string;
  tickets: string[];
}

export interface ProviderRepriceResponse {
  originalTotal: number;
  newTotal: number;
  penalty: number;
  taxDelta: number;
  residual: number;
  currency: string;
}

export interface ProviderAdapter {
  searchFlights(query: { origin: string; destination: string; departAt: string }): ProviderSchedule[];
  priceItinerary(itineraryId: string): PriceQuote;
  createPnr(request: ProviderBookingRequest): ProviderBookingResponse;
  issueTickets(pnrLocator: string): string[];
  repriceForChange(pnrLocator: string): ProviderRepriceResponse;
  exchangeTickets(pnrLocator: string, ticketNumbers: string[]): string[];
}
