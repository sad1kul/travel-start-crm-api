import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { BookingService } from './booking.service';
import { BookingCreateDto } from './dto/booking-create.dto';
import { BookingIssueDto } from './dto/booking-issue.dto';
import { BookingPriceDto } from './dto/booking-price.dto';
import { BookingSearchDto } from './dto/booking-search.dto';

@ApiTags('booking')
@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('search')
  @Roles('admin', 'agent', 'ops')
  search(@Body() dto: BookingSearchDto) {
    return this.bookingService.search(dto);
  }

  @Post('price')
  @Roles('admin', 'agent', 'ops')
  price(@Body() dto: BookingPriceDto) {
    return this.bookingService.price(dto);
  }

  @Post('create')
  @Roles('admin', 'agent')
  create(@Body() dto: BookingCreateDto) {
    return this.bookingService.create(dto);
  }

  @Post('issue')
  @Roles('admin', 'agent')
  issue(@Body() dto: BookingIssueDto) {
    return this.bookingService.issue(dto);
  }
}
