import { Injectable, NotFoundException } from '@nestjs/common';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';

@Injectable()
export class QueuesService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  findAll(kind?: string) {
    let items = this.db.snapshot.queues;
    if (kind) {
      items = items.filter((item) => item.kind === kind);
    }
    return items;
  }

  claim(id: string, assigneeId: string) {
    const queue = this.db.snapshot.queues.find((item) => item.id === id);
    if (!queue) {
      throw new NotFoundException('Queue item not found');
    }
    queue.status = 'in-progress';
    queue.assigneeId = assigneeId;
    return queue;
  }

  complete(id: string) {
    const queue = this.db.snapshot.queues.find((item) => item.id === id);
    if (!queue) {
      throw new NotFoundException('Queue item not found');
    }
    queue.status = 'done';
    return queue;
  }
}
