import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum ArticleCategory {
  DOG = 'dog',
  CAT = 'cat',
  GENERAL = 'general',
}

@Entity('awareness_articles')
export class AwarenessArticle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'enum', enum: ArticleCategory })
  category: ArticleCategory;

  @Column({ name: 'breed_specific', length: 100, nullable: true })
  breedSpecific: string;

  @Column({ type: 'text', array: true, default: [] })
  tags: string[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
