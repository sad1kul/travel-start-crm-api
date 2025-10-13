import { Injectable } from '@nestjs/common';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';

@Injectable()
export class AuditService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  find(entityType?: string, entityId?: string) {
    return this.db.snapshot.audits.filter((log) => {
      if (entityType && log.entityType !== entityType) {
        return false;
      }
      if (entityId && log.entityId !== entityId) {
        return false;
      }
      return true;
    });
  }
}
