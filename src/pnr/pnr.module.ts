import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { PnrController } from './pnr.controller';
import { PnrService } from './pnr.service';

@Module({
  imports: [DatabaseModule],
  controllers: [PnrController],
  providers: [PnrService],
  exports: [PnrService],
})
export class PnrModule {}
