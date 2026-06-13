import { PointsService } from './points.service';
import { CreatePointDto } from './dto/create-point.dto';
export declare class PointsController {
    private readonly pointsService;
    constructor(pointsService: PointsService);
    findAll(): Promise<import("./point.entity").CollectionPoint[]>;
    findOne(id: string): Promise<import("./point.entity").CollectionPoint>;
    create(dto: CreatePointDto): Promise<import("./point.entity").CollectionPoint>;
    update(id: string, dto: Partial<CreatePointDto>): Promise<import("./point.entity").CollectionPoint>;
    remove(id: string): Promise<void>;
}
