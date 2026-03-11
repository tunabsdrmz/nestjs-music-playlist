import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AlbumService } from './album.service';
import { Album } from './schema/album.schema';
import { AlbumCreateDto } from './dto/album-create.dto';
import { AlbumUpdateDto } from './dto/album-update.dto';

@Controller('album')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Get()
  async getAlbums(): Promise<Album[]> {
    return this.albumService.getAlbums();
  }

  @Get(':id')
  async getAlbumById(@Param('id') id: string): Promise<Album> {
    return this.albumService.getAlbumById(id);
  }

  @Post()
  async createAlbum(@Body() albumCreateDto: AlbumCreateDto): Promise<Album> {
    return this.albumService.createAlbum(albumCreateDto);
  }

  @Put(':id')
  async updateAlbum(
    @Param('id') id: string,
    @Body() albumUpdateDto: AlbumUpdateDto,
  ): Promise<Album> {
    return this.albumService.updateAlbum(id, albumUpdateDto);
  }

  @Delete(':id')
  async deleteAlbum(@Param('id') id: string): Promise<void> {
    return this.albumService.deleteAlbum(id);
  }
}
