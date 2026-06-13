import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CampaignsModule } from './modules/campaigns/campaigns.module';
import { PointsModule } from './modules/points/points.module';
import { AwarenessModule } from './modules/awareness/awareness.module';
import { User } from './modules/users/user.entity';
import { Campaign } from './modules/campaigns/campaign.entity';
import { CollectionPoint } from './modules/points/point.entity';
import { AwarenessArticle } from './modules/awareness/awareness.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.get<string>('DATABASE_URL'),
        entities: [User, Campaign, CollectionPoint, AwarenessArticle],
        synchronize: config.get<string>('NODE_ENV') !== 'production',
        logging: config.get<string>('NODE_ENV') === 'development',
      }),
    }),
    AuthModule,
    UsersModule,
    CampaignsModule,
    PointsModule,
    AwarenessModule,
  ],
})
export class AppModule {}
