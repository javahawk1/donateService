import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { RecipientService } from './recipient.service';
import { CreateRecipientDto } from './dto/create-recipient.dto';
import { UpdateRecipientDto } from './dto/update-recipient.dto';

@Controller('recipients')
export class RecipientController {
    constructor(private readonly recipientService: RecipientService) { }

    @Post()
    create(@Body() dto: CreateRecipientDto) {
        return this.recipientService.create(dto);
    }

    @Get()
    findAll() {
        return this.recipientService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.recipientService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateRecipientDto) {
        return this.recipientService.update(+id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.recipientService.remove(+id);
    }
}
