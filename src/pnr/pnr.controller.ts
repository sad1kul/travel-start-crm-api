import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CreatePnrDto, IssueTicketDto } from './dto/create-pnr.dto';
import { PnrService } from './pnr.service';

@ApiTags('pnr')
@Controller('pnr')
export class PnrController {
  constructor(private readonly pnrService: PnrService) {}

  @Get()
  @Roles('admin', 'agent', 'ops', 'viewer')
  findAll(
    @Query() query: PaginationQueryDto,
    @Query('status') status?: string,
    @Query('locator') locator?: string,
    @Query('customerId') customerId?: string,
  ) {
    return this.pnrService.findAll({ ...query, status, locator, customerId });
  }

  @Post()
  @Roles('admin', 'agent')
  create(@Body() dto: CreatePnrDto) {
    return this.pnrService.create(dto);
  }

  @Get(':id')
  @Roles('admin', 'agent', 'ops', 'viewer')
  findOne(@Param('id') id: string) {
    return this.pnrService.findOne(id);
  }

  @Post(':id/ticket')
  @Roles('admin', 'agent')
  issue(@Param('id') id: string, @Body() dto: IssueTicketDto) {
    return this.pnrService.issueTicket(id, dto);
  }

  @Post(':id/cancel')
  @Roles('admin', 'agent', 'ops')
  cancel(@Param('id') id: string) {
    return this.pnrService.cancel(id);
  }
}
