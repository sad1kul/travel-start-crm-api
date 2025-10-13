import { Body, Controller, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { DateChangeService } from './date-change.service';
import { DateChangeConfirmDto, DateChangeOptionsDto } from './dto/date-change-options.dto';

@ApiTags('date-change')
@Controller('date-change')
export class DateChangeController {
  constructor(private readonly dateChangeService: DateChangeService) {}

  @Post(':pnrId/options')
  @Roles('admin', 'agent', 'ops')
  options(@Param('pnrId') pnrId: string, @Body() dto: DateChangeOptionsDto) {
    return this.dateChangeService.listOptions(pnrId, dto);
  }

  @Post(':pnrId/preview')
  @Roles('admin', 'agent', 'ops')
  preview(@Param('pnrId') pnrId: string) {
    return this.dateChangeService.preview(pnrId);
  }

  @Post(':pnrId/confirm')
  @Roles('admin', 'agent')
  confirm(@Param('pnrId') pnrId: string, @Body() dto: DateChangeConfirmDto) {
    return this.dateChangeService.confirm(pnrId, dto);
  }
}
