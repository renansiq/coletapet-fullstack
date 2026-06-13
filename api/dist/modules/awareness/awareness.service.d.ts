import { Repository } from 'typeorm';
import { AwarenessArticle, ArticleCategory } from './awareness.entity';
export declare class AwarenessService {
    private readonly articlesRepo;
    constructor(articlesRepo: Repository<AwarenessArticle>);
    findAll(category?: ArticleCategory): Promise<AwarenessArticle[]>;
    findOne(id: string): Promise<AwarenessArticle>;
}
