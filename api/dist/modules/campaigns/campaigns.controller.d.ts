import { CampaignsService } from './campaigns.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';
import { CampaignType } from './campaign.entity';
export declare class CampaignsController {
    private readonly campaignsService;
    constructor(campaignsService: CampaignsService);
    findAll(type?: CampaignType): Promise<import("./campaign.entity").Campaign[]>;
    findOne(id: string): Promise<import("./campaign.entity").Campaign>;
    create(dto: CreateCampaignDto, req: any): Promise<import("./campaign.entity").Campaign>;
    update(id: string, dto: UpdateCampaignDto): Promise<import("./campaign.entity").Campaign>;
    remove(id: string): Promise<void>;
}
