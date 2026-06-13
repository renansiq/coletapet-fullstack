export declare class CreatePointDto {
    name: string;
    description?: string;
    address: string;
    neighborhood?: string;
    city: string;
    phone?: string;
    openingHours: Record<string, string>;
    acceptedItems: string[];
    latitude?: number;
    longitude?: number;
}
