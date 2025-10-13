import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { SearchService } from './search.service';

@ApiTags('search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @Roles('admin', 'agent', 'ops', 'viewer')
  search(@Query('q') q: string, @Query('limit') limit?: number) {
    return this.searchService.search(q ?? '', limit ? Number(limit) : 10);
  }
}
