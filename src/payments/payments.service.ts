import { Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { InvoicePdfDto } from './dto/invoice-pdf.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class PaymentsService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  create(dto: CreatePaymentDto) {
    const pnr = this.db.snapshot.pnrs.find((item) => item.id === dto.pnrId);
    if (!pnr) {
      throw new NotFoundException('PNR not found');
    }
    const payment = {
      id: uuid(),
      pnrId: dto.pnrId,
      amount: dto.amount,
      currency: dto.currency,
      method: dto.method as 'card' | 'eft' | 'cash',
      reference: dto.reference ?? `PAY-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      createdAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')),
    };
    this.db.snapshot.payments.push(payment);

    const invoice = this.db.snapshot.invoices.find((item) => item.pnrId === dto.pnrId);
    if (!invoice) {
      this.db.snapshot.invoices.push({
        id: uuid(),
        pnrId: dto.pnrId,
        number: `INV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        total: dto.amount,
        currency: dto.currency,
        pdfPath: undefined,
      });
    }

    return payment;
  }

  findInvoice(id: string) {
    const invoice = this.db.snapshot.invoices.find((item) => item.id === id);
    if (!invoice) {
      throw new NotFoundException('Invoice not found');
    }
    return invoice;
  }

  uploadInvoice(id: string, dto: InvoicePdfDto) {
    const invoice = this.findInvoice(id);
    invoice.pdfPath = dto.path;
    return invoice;
  }
}
