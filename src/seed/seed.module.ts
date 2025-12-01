import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  controllers: [
    MongooseModule
  ],
  providers: [SeedService],
})
export class SeedModule {}
