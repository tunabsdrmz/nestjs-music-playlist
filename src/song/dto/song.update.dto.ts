import { IsOptional, IsString, MinLength } from 'class-validator';

export class SongUpdateDto {
  @IsString()
  @IsOptional()
  @MinLength(3)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(3)
  artist?: string;

  @IsString()
  @IsOptional()
  album?: string;
}
