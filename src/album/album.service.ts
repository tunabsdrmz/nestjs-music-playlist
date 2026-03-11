import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Album, AlbumDocument } from './schema/album.schema';
import { AlbumCreateDto } from './dto/album-create.dto';
import { AlbumUpdateDto } from './dto/album-update.dto';
import { SongDocument } from 'src/song/schema/song.schema';
import { Song } from 'src/song/schema/song.schema';

@Injectable()
export class AlbumService {
  constructor(
    @InjectModel(Album.name) private albumModel: Model<AlbumDocument>,
    @InjectModel(Song.name) private songModel: Model<SongDocument>,
  ) {}

  async createAlbum(albumCreateDto: AlbumCreateDto): Promise<Album> {
    try {
      const album = await this.albumModel.create({
        ...albumCreateDto,
        songs: albumCreateDto.songs ?? [],
      });
      if (albumCreateDto.songs?.length) {
        await this.songModel.updateMany(
          { _id: { $in: albumCreateDto.songs } },
          { $set: { album: album._id } },
        );
      }
      await album.save();
      return album;
    } catch (error) {
      throw new InternalServerErrorException(
        'Albums not found please try again',
      );
    }
  }

  async getAlbums(): Promise<Album[]> {
    try {
      const albums = await this.albumModel.find().populate('songs').exec();
      return albums;
    } catch (error) {
      throw new InternalServerErrorException(
        'Album not created please try again',
      );
    }
  }

  async getAlbumById(id: string): Promise<Album> {
    try {
      const album = await this.albumModel.findById(id).populate('songs').exec();
      if (!album) {
        throw new NotFoundException('Album not found');
      }
      return album;
    } catch (error) {
      throw new InternalServerErrorException(
        'Album not found please try again',
      );
    }
  }

  async updateAlbum(
    id: string,
    albumUpdateDto: AlbumUpdateDto,
  ): Promise<Album> {
    try {
      const album = await this.albumModel
        .findByIdAndUpdate(id, albumUpdateDto, { new: true })
        .populate('songs')
        .exec();
      if (albumUpdateDto.songs?.length) {
        await this.songModel.updateMany(
          { _id: { $in: albumUpdateDto.songs } },
          { $set: { album: album?.id } },
        );
      }
      if (!album) {
        throw new NotFoundException('Album not found');
      }
      return album;
    } catch (error) {
      throw new InternalServerErrorException(
        'Album not updated please try again',
      );
    }
  }
  async deleteAlbum(id: string): Promise<void> {
    try {
      const album = await this.albumModel.findById(id);
      if (!album) {
        throw new NotFoundException('Album not found');
      }
      await this.songModel.deleteMany({ album: album._id }).exec();

      await album.deleteOne();
    } catch (error) {
      throw new InternalServerErrorException(
        'Album not deleted please try again',
      );
    }
  }
}
