import {
  Controller, Get, Post, Patch, Delete,
  Body, Param, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PointsService } from './points.service';
import { CreatePointDto } from './dto/create-point.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('points')
@Controller('points')
export class PointsController {
  constructor(private readonly pointsService: PointsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar pontos de coleta ativos' })
  findAll() {
    return this.pointsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalhe de um ponto de coleta' })
  findOne(@Param('id') id: string) {
    return this.pointsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar ponto de coleta (admin)' })
  create(@Body() dto: CreatePointDto) {
    return this.pointsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar ponto de coleta (admin)' })
  update(@Param('id') id: string, @Body() dto: Partial<CreatePointDto>) {
    return this.pointsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remover ponto de coleta (admin)' })
  remove(@Param('id') id: string) {
    return this.pointsService.remove(id);
  }
}
