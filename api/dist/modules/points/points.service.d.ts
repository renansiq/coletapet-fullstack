import { Repository } from 'typeorm';
import { CollectionPoint } from './point.entity';
import { CreatePointDto } from './dto/create-point.dto';
export declare class PointsService {
    private readonly pointsRepo;
    constructor(pointsRepo: Repository<CollectionPoint>);
    findAll(): Promise<CollectionPoint[]>;
    findOne(id: string): Promise<CollectionPoint>;
    create(dto: CreatePointDto): Promise<CollectionPoint>;
    update(id: string, dto: Partial<CreatePointDto>): Promise<CollectionPoint>;
    remove(id: string): Promise<void>;
}
