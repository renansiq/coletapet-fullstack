import { Repository } from 'typeorm';
import { Campaign, CampaignType } from './campaign.entity';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';
import { User } from '../users/user.entity';
export declare class CampaignsService {
    private readonly campaignsRepo;
    constructor(campaignsRepo: Repository<Campaign>);
    findAll(type?: CampaignType): Promise<Campaign[]>;
    findOne(id: string): Promise<Campaign>;
    create(dto: CreateCampaignDto, user: User): Promise<Campaign>;
    update(id: string, dto: UpdateCampaignDto): Promise<Campaign>;
    remove(id: string): Promise<void>;
}
