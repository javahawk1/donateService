import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipient } from './recipient.entity';
import { RecipientService } from './recipient.service';
import { RecipientController } from './recipient.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Recipient])],
    controllers: [RecipientController],
    providers: [RecipientService],
})
export class RecipientModule { }
