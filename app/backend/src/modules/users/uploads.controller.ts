import { Controller, Get, Param, Res, NotFoundException } from '@nestjs/common';
import { FastifyReply } from 'fastify';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

/**
 * Custom controller to serve static files manually to avoid Fastify plugin conflicts.
 */
@Controller('uploads')
export class UploadsController {
  @Get('avatars/:filename')
  serveAvatar(@Param('filename') filename: string, @Res() res: FastifyReply) {
    const filePath = join(process.cwd(), 'uploads', 'avatars', filename);
    
    if (!existsSync(filePath)) {
      throw new NotFoundException('Imagem não encontrada');
    }

    const stream = createReadStream(filePath);
    
    let mimeType = 'image/jpeg';
    if (filename.endsWith('.png')) mimeType = 'image/png';
    else if (filename.endsWith('.webp')) mimeType = 'image/webp';
    else if (filename.endsWith('.gif')) mimeType = 'image/gif';

    res.type(mimeType).send(stream);
  }
}
