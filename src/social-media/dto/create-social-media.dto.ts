import { IsString, IsOptional, IsUrl, MinLength, MaxLength } from 'class-validator';

export class CreateSocialMediaDto {
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    social_media: string;

    @IsOptional()
    @IsString()
    @IsUrl()
    @MaxLength(500)
    iconic_url?: string;
}