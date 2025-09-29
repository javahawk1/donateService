import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cards } from './cards.entity';
import { CreateCardsDto } from './dto/create-cards.dto';
import { UpdateCardsDto } from './dto/update-cards.dto';
import { Recipient } from '../recipients/recipient.entity';

@Injectable()
export class CardsService {
    constructor(
        @InjectRepository(Cards)
        private cardsRepo: Repository<Cards>,
        @InjectRepository(Recipient)
        private recipientRepo: Repository<Recipient>,
    ) { }

    async create(dto: CreateCardsDto): Promise<Cards> {
        const recipient = await this.recipientRepo.findOne({ where: { id: dto.recipientId } });
        if (!recipient) throw new NotFoundException('Recipient not found');

        const card = this.cardsRepo.create({
            card_type: dto.card_type,
            card_number: dto.card_number,
            expiry_date: dto.expiry_date,
            recipient,
        });

        return await this.cardsRepo.save(card);
    }

    async findAll(): Promise<Cards[]> {
        return await this.cardsRepo.find({ relations: ['recipient'] });
    }

    async findOne(id: number): Promise<Cards> {
        const card = await this.cardsRepo.findOne({ where: { id }, relations: ['recipient'] });
        if (!card) throw new NotFoundException('Card not found');
        return card;
    }

    async update(id: number, dto: UpdateCardsDto): Promise<Cards> {
        const card = await this.findOne(id);
        Object.assign(card, dto);
        return await this.cardsRepo.save(card);
    }

    async remove(id: number): Promise<void> {
        const result = await this.cardsRepo.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Card with ID ${id} not found`);
        }
    }
}
