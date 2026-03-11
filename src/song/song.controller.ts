import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { SongCreateDto } from './dto/song.create.dto';
import { Song } from './schema/song.schema';
import { SongService } from './song.service';
import { SongUpdateDto } from './dto/song.update.dto';

@Controller('song')
export class SongController {
  constructor(private readonly songService: SongService) {}

  @Post()
  async createSong(@Body() songCreateDto: SongCreateDto): Promise<Song> {
    return this.songService.createSong(songCreateDto);
  }

  @Get()
  async getSongs(): Promise<Song[]> {
    return this.songService.getSongs();
  }
  @Get(':id')
  async getSongById(@Param('id') id: string): Promise<Song> {
    return this.songService.getSongById(id);
  }

  @Put(':id')
  async updateSong(
    @Param('id') id: string,
    @Body() songUpdateDto: SongUpdateDto,
  ): Promise<Song> {
    return this.songService.updateSong(id, songUpdateDto);
  }

  @Delete(':id')
  async deleteSong(@Param('id') id: string): Promise<void> {
    return this.songService.deleteSong(id);
  }
}
