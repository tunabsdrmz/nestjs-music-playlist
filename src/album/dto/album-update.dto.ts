import {
  IsArray,
  IsMongoId,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class AlbumUpdateDto {
  @IsString()
  @IsOptional()
  @MinLength(3)
  name?: string;

  @IsString()
  @IsOptional()
  artist?: string;

  @IsNumber()
  @IsOptional()
  @IsPositive()
  @Min(1900)
  year?: number;

  @IsString()
  @IsOptional()
  genre?: string;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  songs?: string[];
}
