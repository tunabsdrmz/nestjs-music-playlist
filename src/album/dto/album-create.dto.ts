import {
  IsArray,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class AlbumCreateDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  artist: string;

  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  @Min(1900)
  year: number;

  @IsString()
  @IsNotEmpty()
  genre: string;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  songs?: string[];
}
