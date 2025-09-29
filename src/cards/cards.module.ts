import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cards } from './cards.entity';
import { CardsService } from './cards.service';
import { CardsController } from './cards.controller';
import { Recipient } from '../recipients/recipient.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Cards, Recipient])],
    controllers: [CardsController],
    providers: [CardsService],
})
export class CardsModule { }
