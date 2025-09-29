import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipient } from './recipient.entity';
import { CreateRecipientDto } from './dto/create-recipient.dto';
import { UpdateRecipientDto } from './dto/update-recipient.dto';

@Injectable()
export class RecipientService {
    constructor(
        @InjectRepository(Recipient)
        private recipientRepo: Repository<Recipient>,
    ) { }

    async create(dto: CreateRecipientDto): Promise<Recipient> {
        const recipient = this.recipientRepo.create(dto);
        return await this.recipientRepo.save(recipient);
    }

    async findAll(): Promise<Recipient[]> {
        return await this.recipientRepo.find({ relations: ['cards', 'socials'] });
    }

    async findOne(id: number): Promise<Recipient> {
        const recipient = await this.recipientRepo.findOne({
            where: { id },
            relations: ['cards', 'socials'],
        });
        if (!recipient) throw new NotFoundException('Recipient not found');
        return recipient;
    }

    async update(id: number, dto: UpdateRecipientDto): Promise<Recipient> {
        const recipient = await this.findOne(id);
        Object.assign(recipient, dto);
        return await this.recipientRepo.save(recipient);
    }
    async remove(id: number): Promise<void> {
        await this.recipientRepo.delete(id);
    }
}
