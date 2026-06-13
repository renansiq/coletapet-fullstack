import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AwarenessService } from './awareness.service';
import { ArticleCategory } from './awareness.entity';

@ApiTags('awareness')
@Controller('awareness')
export class AwarenessController {
  constructor(private readonly awarenessService: AwarenessService) {}

  @Get()
  @ApiOperation({ summary: 'Listar artigos de conscientização' })
  @ApiQuery({ name: 'category', enum: ArticleCategory, required: false })
  findAll(@Query('category') category?: ArticleCategory) {
    return this.awarenessService.findAll(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalhe de um artigo' })
  findOne(@Param('id') id: string) {
    return this.awarenessService.findOne(id);
  }
}
