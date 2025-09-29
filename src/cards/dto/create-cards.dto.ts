import { IsEnum, IsString, IsNumber, IsOptional, Length, Matches } from 'class-validator';

export class CreateCardsDto {
    @IsEnum(['Visa', 'MasterCard', 'UzCard', 'Humo'])
    card_type: 'Visa' | 'MasterCard' | 'UzCard' | 'Humo';

    @IsString()
    @Length(16, 20)
    card_number: string;

    @IsOptional()
    @IsString()
    @Matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/) // MM/YY format
    expiry_date?: string;

    @IsNumber()
    recipientId: number;
}