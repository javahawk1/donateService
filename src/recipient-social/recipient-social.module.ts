import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipientSocial } from './recipient-social.entity';
import { Recipient } from '../recipients/recipient.entity';
import { SocialMedia } from '../social-media/social-media.entity';
import { RecipientSocialService } from './recipient-social.service';
import { RecipientSocialController } from './recipient-social.controller';

@Module({
    imports: [TypeOrmModule.forFeature([RecipientSocial, Recipient, SocialMedia])],
    controllers: [RecipientSocialController],
    providers: [RecipientSocialService],
})
export class RecipientSocialModule { }
