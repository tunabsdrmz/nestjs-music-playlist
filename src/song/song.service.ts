import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Song, SongDocument } from './schema/song.schema';
import { SongCreateDto } from './dto/song.create.dto';
import { SongUpdateDto } from './dto/song.update.dto';
import { Album, AlbumDocument } from 'src/album/schema/album.schema';

@Injectable()
export class SongService {
  constructor(
    @InjectModel(Song.name) private songModel: Model<SongDocument>,
    @InjectModel(Album.name) private albumModel: Model<AlbumDocument>,
  ) {}

  async createSong(songCreateDto: SongCreateDto): Promise<Song> {
    try {
      const song = await this.songModel.create(songCreateDto);
      const album = await this.albumModel.findById(songCreateDto.album);
      if (!album) {
        throw new NotFoundException('Album not found');
      }
      await album.updateOne({ $push: { songs: song._id } }).exec();
      return song;
    } catch (error) {
      throw new InternalServerErrorException(
        'Song not created please try again',
      );
    }
  }

  async getSongs(): Promise<Song[]> {
    try {
      const songs = await this.songModel.find().populate('album').exec();
      if (!songs) {
        throw new NotFoundException('Songs not found');
      }
      return songs;
    } catch (error) {
      throw new InternalServerErrorException(
        'Songs not found please try again',
      );
    }
  }

  async getSongById(id: string): Promise<Song> {
    try {
      const song = await this.songModel.findById(id).populate('album').exec();
      if (!song) {
        throw new NotFoundException('Song not found');
      }
      return song;
    } catch (error) {
      throw new InternalServerErrorException('Song not found please try again');
    }
  }

  async updateSong(id: string, songUpdateDto: SongUpdateDto): Promise<Song> {
    try {
      const song = await this.songModel
        .findByIdAndUpdate(id, songUpdateDto, { new: true })
        .exec();
      if (!song) {
        throw new NotFoundException('Song not found');
      }
      return song;
    } catch (error) {
      throw new InternalServerErrorException(
        'Song not updated please try again',
      );
    }
  }

  async deleteSong(id: string): Promise<void> {
    try {
      const song = await this.songModel.findByIdAndDelete(id);
      if (!song) {
        throw new NotFoundException('Song not found');
      }
      const album = await this.albumModel.findById(song.album);
      if (!album) {
        throw new NotFoundException('Album not found');
      }
      await album.updateOne({ $pull: { songs: song._id } }).exec();
      await album.save();
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
