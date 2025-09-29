import { IsNumber, IsOptional, IsString, IsUrl, Min } from 'class-validator';

export class CreateRecipientSocialDto {
    @IsNumber()
    @Min(1)
    recipientId: number;

    @IsNumber()
    @Min(1)
    socialId: number;

    @IsOptional()
    @IsString()
    @IsUrl()
    social_url?: string;
}