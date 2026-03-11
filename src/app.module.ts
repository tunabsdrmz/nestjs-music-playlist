import { Module } from '@nestjs/common';
import { AlbumModule } from './album/album.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { SongModule } from './song/song.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AlbumModule,
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    SongModule,
    AuthModule,
  ],
})
export class AppModule {}
