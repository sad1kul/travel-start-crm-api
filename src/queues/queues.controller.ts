import { Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { QueuesService } from './queues.service';

@ApiTags('queues')
@Controller('queues')
export class QueuesController {
  constructor(private readonly queuesService: QueuesService) {}

  @Get()
  @Roles('admin', 'agent', 'ops')
  findAll(@Query('kind') kind?: string) {
    return this.queuesService.findAll(kind);
  }

  @Post(':id/claim')
  @Roles('admin', 'agent', 'ops')
  claim(@Param('id') id: string, @Req() req: any) {
    const userId = req.user?.userId ?? 'system';
    return this.queuesService.claim(id, userId);
  }

  @Post(':id/complete')
  @Roles('admin', 'agent', 'ops')
  complete(@Param('id') id: string) {
    return this.queuesService.complete(id);
  }
}
