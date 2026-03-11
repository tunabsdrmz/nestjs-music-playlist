import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type SongDocument = HydratedDocument<Song>;

@Schema({ timestamps: true })
export class Song {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop({ required: true })
  artist: string;

  @Prop({ type: Types.ObjectId, ref: 'Album', required: true })
  album: Types.ObjectId;
}

export const SongSchema = SchemaFactory.createForClass(Song);
