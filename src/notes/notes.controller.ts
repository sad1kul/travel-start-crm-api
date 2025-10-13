import { Body, Controller, Get, Param, Post, Query, Req, Res, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { CreateNoteDto } from './dto/create-note.dto';
import { NotesService } from './notes.service';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';

@ApiTags('notes')
@Controller()
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post('notes')
  @Roles('admin', 'agent', 'ops')
  create(@Body() dto: CreateNoteDto, @Req() req: any) {
    const authorId = req.user?.userId ?? 'system';
    return this.notesService.create(dto, authorId);
  }

  @Get('notes')
  @Roles('admin', 'agent', 'ops', 'viewer')
  find(@Query('entityType') entityType?: string, @Query('entityId') entityId?: string) {
    return this.notesService.find(entityType, entityId);
  }

  @Post('attachments')
  @Roles('admin', 'agent', 'ops')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: 'uploads',
        filename: (req, file, cb) => {
          const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          cb(null, `${unique}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  upload(
    @Body() dto: CreateAttachmentDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const path = file?.path ?? '';
    return this.notesService.addAttachment({
      entityType: dto.entityType,
      entityId: dto.entityId,
      path,
      filename: file?.originalname ?? 'unknown',
      mime: file?.mimetype ?? 'application/octet-stream',
    });
  }

  @Get('attachments/:id/download')
  @Roles('admin', 'agent', 'ops', 'viewer')
  download(@Param('id') id: string, @Res() res: Response) {
    const attachment = this.notesService.findAttachment(id);
    res.setHeader('Content-Type', attachment.mime);
    res.setHeader('Content-Disposition', `attachment; filename="${attachment.filename}"`);
    return res.json(attachment);
  }
}
