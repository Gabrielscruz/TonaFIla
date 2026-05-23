import { IsString, IsOptional, MinLength, IsArray, ArrayMaxSize } from 'class-validator';

export class UpdateBusinessDto {
  @IsString()
  @MinLength(3)
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsString()
  @IsOptional()
  videoUrl?: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(5, { message: 'Máximo de 5 fotos permitidas.' })
  @IsOptional()
  photosBase64?: string[];

  @IsString()
  @IsOptional()
  videoBase64?: string;
}
