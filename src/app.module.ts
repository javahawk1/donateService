import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipient } from './recipients/recipient.entity';
import { Cards } from './cards/cards.entity';
import { SocialMedia } from './social-media/social-media.entity';
import { RecipientSocial } from './recipient-social/recipient-social.entity';

import { RecipientModule } from './recipients/recipient.module';
import { CardsModule } from './cards/cards.module';
import { SocialMediaModule } from './social-media/social-media.module';
import { RecipientSocialModule } from './recipient-social/recipient-social.module';
import configuration from './config/configuration';

@Module({
  imports: [
    // Config module ni birinchi qo'shamiz
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
      envFilePath: '.env',
    }),

    // TypeORM module - config service orqali
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.database'),
        entities: [Recipient, Cards, SocialMedia, RecipientSocial],
        synchronize: configService.get<boolean>('database.synchronize'),
        logging: configService.get<boolean>('database.logging'),
      }),
      inject: [ConfigService],
    }),

    RecipientModule,
    CardsModule,
    SocialMediaModule,
    RecipientSocialModule,
  ],
})
export class AppModule { }