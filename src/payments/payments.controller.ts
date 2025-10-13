import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { InvoicePdfDto } from './dto/invoice-pdf.dto';

@ApiTags('payments')
@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('payments')
  @Roles('admin', 'agent')
  create(@Body() dto: CreatePaymentDto) {
    return this.paymentsService.create(dto);
  }

  @Get('invoices/:id')
  @Roles('admin', 'agent', 'ops')
  findInvoice(@Param('id') id: string) {
    return this.paymentsService.findInvoice(id);
  }

  @Post('invoices/:id/pdf')
  @Roles('admin', 'agent')
  uploadPdf(@Param('id') id: string, @Body() dto: InvoicePdfDto) {
    return this.paymentsService.uploadInvoice(id, dto);
  }
}
