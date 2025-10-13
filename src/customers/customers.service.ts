import { Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Customer, Traveler } from '../common/interfaces/entities';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { CreateTravelerDto } from './dto/create-traveler.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class CustomersService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  findAll({ offset = 0, limit = 25 }: PaginationQueryDto) {
    return this.db.snapshot.customers.slice(offset, offset + limit);
  }

  create(payload: CreateCustomerDto): Customer {
    const now = toIsoString(DateTime.now().setZone('Africa/Johannesburg'));
    const customer: Customer = {
      id: uuid(),
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      createdAt: now,
      updatedAt: now,
    };
    this.db.snapshot.customers.push(customer);
    return customer;
  }

  findOne(id: string): Customer {
    const customer = this.db.snapshot.customers.find((item) => item.id === id);
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }
    return customer;
  }

  update(id: string, payload: UpdateCustomerDto): Customer {
    const customer = this.findOne(id);
    Object.assign(customer, payload, { updatedAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')) });
    return customer;
  }

  findTravelers(customerId: string): Traveler[] {
    this.findOne(customerId);
    return this.db.snapshot.travelers.filter((traveler) => traveler.customerId === customerId);
  }

  createTraveler(customerId: string, payload: CreateTravelerDto): Traveler {
    this.findOne(customerId);
    const traveler: Traveler = {
      id: uuid(),
      customerId,
      firstName: payload.firstName,
      lastName: payload.lastName,
      birthDate: payload.birthDate,
      email: payload.email,
      phone: payload.phone,
    };
    this.db.snapshot.travelers.push(traveler);
    return traveler;
  }
}
