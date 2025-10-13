import { Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { v4 as uuid } from 'uuid';
import { InMemoryDatabaseService } from '../database/in-memory-database.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { toIsoString } from '../common/utils/datetime.util';

@Injectable()
export class NotesService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  create(dto: CreateNoteDto, authorId: string) {
    const note = {
      id: uuid(),
      entityType: dto.entityType,
      entityId: dto.entityId,
      body: dto.body,
      authorId,
      createdAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')),
    };
    this.db.snapshot.notes.push(note);
    return note;
  }

  find(entityType?: string, entityId?: string) {
    return this.db.snapshot.notes.filter((note) => {
      if (entityType && note.entityType !== entityType) {
        return false;
      }
      if (entityId && note.entityId !== entityId) {
        return false;
      }
      return true;
    });
  }

  addAttachment(metadata: { entityType: string; entityId: string; path: string; filename: string; mime: string }) {
    const attachment = {
      id: uuid(),
      ...metadata,
      createdAt: toIsoString(DateTime.now().setZone('Africa/Johannesburg')),
    };
    this.db.snapshot.attachments.push(attachment);
    return attachment;
  }

  findAttachment(id: string) {
    const attachment = this.db.snapshot.attachments.find((item) => item.id === id);
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }
    return attachment;
  }
}
