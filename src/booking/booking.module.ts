import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { ProvidersModule } from '../providers/providers.module';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [DatabaseModule, ProvidersModule],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
