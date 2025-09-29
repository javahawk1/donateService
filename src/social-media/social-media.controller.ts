import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { SocialMediaService } from './social-media.service';
import { CreateSocialMediaDto } from './dto/create-social-media.dto';
import { UpdateSocialMediaDto } from './dto/update-social-media.dto';

@Controller('social-media')
export class SocialMediaController {
    constructor(private readonly socialMediaService: SocialMediaService) { }

    @Post()
    create(@Body() dto: CreateSocialMediaDto) {
        return this.socialMediaService.create(dto);
    }

    @Get()
    findAll() {
        return this.socialMediaService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.socialMediaService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateSocialMediaDto) {
        return this.socialMediaService.update(+id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.socialMediaService.remove(+id);
    }
}
