import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type AlbumDocument = HydratedDocument<Album>;

@Schema({ timestamps: true })
export class Album {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true })
  artist: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true })
  genre: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Song' }], default: [] })
  songs: Types.ObjectId[];
}

export const AlbumSchema = SchemaFactory.createForClass(Album);
