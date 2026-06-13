import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign, CampaignType } from './campaign.entity';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';
import { User } from '../users/user.entity';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private readonly campaignsRepo: Repository<Campaign>,
  ) {}

  async findAll(type?: CampaignType): Promise<Campaign[]> {
    const query = this.campaignsRepo
      .createQueryBuilder('campaign')
      .leftJoinAndSelect('campaign.createdBy', 'user')
      .where('campaign.is_active = true');

    if (type) query.andWhere('campaign.type = :type', { type });

    return query.orderBy('campaign.created_at', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Campaign> {
    const campaign = await this.campaignsRepo.findOne({
      where: { id, isActive: true },
      relations: ['createdBy'],
    });
    if (!campaign) throw new NotFoundException('Campanha não encontrada');
    return campaign;
  }

  async create(dto: CreateCampaignDto, user: User): Promise<Campaign> {
    const campaign = this.campaignsRepo.create({
      ...dto,
      createdBy: user,
      createdById: user.id,
    });
    return this.campaignsRepo.save(campaign);
  }

  async update(id: string, dto: UpdateCampaignDto): Promise<Campaign> {
    const campaign = await this.findOne(id);
    Object.assign(campaign, dto);
    return this.campaignsRepo.save(campaign);
  }

  async remove(id: string): Promise<void> {
    const campaign = await this.findOne(id);
    campaign.isActive = false;
    await this.campaignsRepo.save(campaign);
  }
}
