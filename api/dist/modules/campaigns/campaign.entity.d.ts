import { User } from '../users/user.entity';
export declare enum CampaignType {
    VACCINATION = "vaccination",
    COLLECTION = "collection",
    CARE_TIP = "care_tip",
    AWARENESS = "awareness"
}
export declare class Campaign {
    id: string;
    title: string;
    description: string;
    type: CampaignType;
    startDate: string;
    endDate: string;
    location: string;
    imageUrl: string;
    isActive: boolean;
    createdBy: User;
    createdById: string;
    createdAt: Date;
    updatedAt: Date;
}
