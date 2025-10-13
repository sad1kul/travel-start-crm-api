import { Injectable } from '@nestjs/common';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';

@Injectable()
export class SearchService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  search(query: string, limit = 10) {
    const normalized = query.toLowerCase();
    const customers = this.db.snapshot.customers
      .filter((customer) => customer.name.toLowerCase().includes(normalized))
      .map((customer) => ({ type: 'customer', id: customer.id, name: customer.name }));

    const pnrs = this.db.snapshot.pnrs
      .filter((pnr) => pnr.locator.toLowerCase().includes(normalized))
      .map((pnr) => ({ type: 'pnr', id: pnr.id, locator: pnr.locator, status: pnr.status }));

    const travelers = this.db.snapshot.travelers
      .filter((traveler) => `${traveler.firstName} ${traveler.lastName}`.toLowerCase().includes(normalized))
      .map((traveler) => ({
        type: 'traveler',
        id: traveler.id,
        name: `${traveler.firstName} ${traveler.lastName}`,
        customerId: traveler.customerId,
      }));

    return [...customers, ...pnrs, ...travelers].slice(0, limit);
  }
}
