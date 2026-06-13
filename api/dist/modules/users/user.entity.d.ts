import { Campaign } from '../campaigns/campaign.entity';
export declare enum UserRole {
    ADMIN = "admin",
    VOLUNTEER = "volunteer"
}
export declare class User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    campaigns: Campaign[];
}
