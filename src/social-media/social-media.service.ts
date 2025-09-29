import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SocialMedia } from './social-media.entity';
import { CreateSocialMediaDto } from './dto/create-social-media.dto';
import { UpdateSocialMediaDto } from './dto/update-social-media.dto';

@Injectable()
export class SocialMediaService {
    constructor(
        @InjectRepository(SocialMedia)
        private socialMediaRepo: Repository<SocialMedia>,
    ) { }

    async create(dto: CreateSocialMediaDto): Promise<SocialMedia> {
        const social = this.socialMediaRepo.create(dto);
        return await this.socialMediaRepo.save(social);
    }

    async findAll(): Promise<SocialMedia[]> {
        return await this.socialMediaRepo.find({
            relations: ['recipientSocials', 'recipientSocials.recipient']
        });
    }
    async findOne(id: number): Promise<SocialMedia> {
        const social = await this.socialMediaRepo.findOne({ where: { id } });
        if (!social) throw new NotFoundException('Social media not found');
        return social;
    }

    async update(id: number, dto: UpdateSocialMediaDto): Promise<SocialMedia> {
        const social = await this.findOne(id);
        Object.assign(social, dto);
        return await this.socialMediaRepo.save(social);
    }

    async remove(id: number): Promise<void> {
        await this.socialMediaRepo.delete(id);
    }


}
