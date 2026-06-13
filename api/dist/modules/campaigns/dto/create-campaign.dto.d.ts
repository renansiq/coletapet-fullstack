import { CampaignType } from '../campaign.entity';
export declare class CreateCampaignDto {
    title: string;
    description: string;
    type: CampaignType;
    startDate: string;
    endDate?: string;
    location?: string;
    imageUrl?: string;
}
