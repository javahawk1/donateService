import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { CardsService } from './cards.service';
import { CreateCardsDto } from './dto/create-cards.dto';
import { UpdateCardsDto } from './dto/update-cards.dto';

@Controller('cards')
export class CardsController {
    constructor(private readonly cardsService: CardsService) { }

    @Post()
    create(@Body() dto: CreateCardsDto) {
        return this.cardsService.create(dto);
    }

    @Get()
    findAll() {
        return this.cardsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.cardsService.findOne(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateCardsDto) {
        return this.cardsService.update(+id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.cardsService.remove(+id);
    }
}
