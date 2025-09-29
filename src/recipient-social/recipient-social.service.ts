import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecipientSocial } from './recipient-social.entity';
import { CreateRecipientSocialDto } from './dto/create-recipient-social.dto';
import { UpdateRecipientSocialDto } from './dto/update-recipient-social.dto';
import { Recipient } from '../recipients/recipient.entity';
import { SocialMedia } from 'src/social-media/social-media.entity';

@Injectable()
export class RecipientSocialService {
    constructor(
        @InjectRepository(RecipientSocial)
        private rsRepo: Repository<RecipientSocial>,
        @InjectRepository(Recipient)
        private recipientRepo: Repository<Recipient>,
        @InjectRepository(SocialMedia)
        private socialRepo: Repository<SocialMedia>,
    ) { }

    async create(dto: CreateRecipientSocialDto): Promise<RecipientSocial> {
        const recipient = await this.recipientRepo.findOne({ where: { id: dto.recipientId } });
        if (!recipient) throw new NotFoundException('Recipient not found');

        const social = await this.socialRepo.findOne({ where: { id: dto.socialId } });
        if (!social) throw new NotFoundException('Social media not found');

        const rs = this.rsRepo.create({
            recipient,
            social,
            social_url: dto.social_url,
        });

        return await this.rsRepo.save(rs);
    }

    async findAll(): Promise<RecipientSocial[]> {
        return await this.rsRepo.find({ relations: ['recipient', 'social'] });
    }

    async findOne(id: number): Promise<RecipientSocial> {
        const rs = await this.rsRepo.findOne({ where: { id }, relations: ['recipient', 'social'] });
        if (!rs) throw new NotFoundException('RecipientSocial not found');
        return rs;
    }

    async update(id: number, dto: UpdateRecipientSocialDto): Promise<RecipientSocial> {
        const rs = await this.findOne(id);

        if (dto.recipientId) {
            const recipient = await this.recipientRepo.findOne({ where: { id: dto.recipientId } });
            if (!recipient) throw new NotFoundException('Recipient not found');
            rs.recipient = recipient;
        }

        if (dto.socialId) {
            const social = await this.socialRepo.findOne({ where: { id: dto.socialId } });
            if (!social) throw new NotFoundException('Social media not found');
            rs.social = social;
        }

        if (dto.social_url) rs.social_url = dto.social_url;

        return await this.rsRepo.save(rs);
    }

    async remove(id: number): Promise<void> {
        await this.rsRepo.delete(id);
    }
}
