import { AwarenessService } from './awareness.service';
import { ArticleCategory } from './awareness.entity';
export declare class AwarenessController {
    private readonly awarenessService;
    constructor(awarenessService: AwarenessService);
    findAll(category?: ArticleCategory): Promise<import("./awareness.entity").AwarenessArticle[]>;
    findOne(id: string): Promise<import("./awareness.entity").AwarenessArticle>;
}
