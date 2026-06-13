import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AwarenessArticle, ArticleCategory } from './awareness.entity';

@Injectable()
export class AwarenessService {
  constructor(
    @InjectRepository(AwarenessArticle)
    private readonly articlesRepo: Repository<AwarenessArticle>,
  ) {}

  async findAll(category?: ArticleCategory): Promise<AwarenessArticle[]> {
    const where: any = {};
    if (category) where.category = category;
    return this.articlesRepo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<AwarenessArticle> {
    const article = await this.articlesRepo.findOne({ where: { id } });
    if (!article) throw new NotFoundException('Artigo não encontrado');
    return article;
  }
}
