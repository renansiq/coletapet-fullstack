import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CollectionPoint } from './point.entity';
import { CreatePointDto } from './dto/create-point.dto';

@Injectable()
export class PointsService {
  constructor(
    @InjectRepository(CollectionPoint)
    private readonly pointsRepo: Repository<CollectionPoint>,
  ) {}

  async findAll(): Promise<CollectionPoint[]> {
    return this.pointsRepo.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<CollectionPoint> {
    const point = await this.pointsRepo.findOne({ where: { id, isActive: true } });
    if (!point) throw new NotFoundException('Ponto de coleta não encontrado');
    return point;
  }

  async create(dto: CreatePointDto): Promise<CollectionPoint> {
    const point = this.pointsRepo.create(dto);
    return this.pointsRepo.save(point);
  }

  async update(id: string, dto: Partial<CreatePointDto>): Promise<CollectionPoint> {
    const point = await this.findOne(id);
    Object.assign(point, dto);
    return this.pointsRepo.save(point);
  }

  async remove(id: string): Promise<void> {
    const point = await this.findOne(id);
    point.isActive = false;
    await this.pointsRepo.save(point);
  }
}
