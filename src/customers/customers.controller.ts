import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { CreateTravelerDto } from './dto/create-traveler.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@ApiTags('customers')
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  @Roles('admin', 'agent', 'ops', 'viewer')
  findAll(@Query() query: PaginationQueryDto) {
    return this.customersService.findAll(query);
  }

  @Post()
  @Roles('admin', 'agent')
  create(@Body() dto: CreateCustomerDto) {
    return this.customersService.create(dto);
  }

  @Get(':id')
  @Roles('admin', 'agent', 'ops', 'viewer')
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(id);
  }

  @Patch(':id')
  @Roles('admin', 'agent')
  update(@Param('id') id: string, @Body() dto: UpdateCustomerDto) {
    return this.customersService.update(id, dto);
  }

  @Get(':id/travelers')
  @Roles('admin', 'agent', 'ops', 'viewer')
  travelers(@Param('id') id: string) {
    return this.customersService.findTravelers(id);
  }

  @Post(':id/travelers')
  @Roles('admin', 'agent')
  createTraveler(@Param('id') id: string, @Body() dto: CreateTravelerDto) {
    return this.customersService.createTraveler(id, dto);
  }
}
