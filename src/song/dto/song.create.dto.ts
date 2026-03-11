import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SongCreateDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  artist: string;

  @IsString()
  @IsNotEmpty()
  album: string;
}
