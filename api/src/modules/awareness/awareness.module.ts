import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AwarenessArticle } from './awareness.entity';
import { AwarenessService } from './awareness.service';
import { AwarenessController } from './awareness.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AwarenessArticle])],
  providers: [AwarenessService],
  controllers: [AwarenessController],
  exports: [AwarenessService],
})
export class AwarenessModule {}
