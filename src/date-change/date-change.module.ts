import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { ProvidersModule } from '../providers/providers.module';
import { DateChangeController } from './date-change.controller';
import { DateChangeService } from './date-change.service';

@Module({
  imports: [DatabaseModule, ProvidersModule],
  controllers: [DateChangeController],
  providers: [DateChangeService],
})
export class DateChangeModule {}
