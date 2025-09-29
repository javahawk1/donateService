import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class CreateRecipientDto {
    @IsString()
    @MinLength(2)
    name: string;

    @IsOptional()
    @IsString()
    full_name?: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsOptional()
    @IsString()
    token?: string;

    @IsOptional()
    @IsString()
    address?: string;
}