import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { RecipientSocialService } from './recipient-social.service';
import { CreateRecipientSocialDto } from './dto/create-recipient-social.dto';
import { UpdateRecipientSocialDto } from './dto/update-recipient-social.dto';

@Controller('recipient-social')
export class RecipientSocialController {
    constructor(private readonly rsService: RecipientSocialService) { }

    @Post()
    create(@Body() dto: CreateRecipientSocialDto) {
        return this.rsService.create(dto);
    }

    @Get()
    findAll() {
        return this.rsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.rsService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateRecipientSocialDto) {
        return this.rsService.update(+id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.rsService.remove(+id);
    }
}
