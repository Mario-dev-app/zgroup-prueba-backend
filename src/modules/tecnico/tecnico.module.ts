import { Module } from '@nestjs/common';
import { TecnicoService } from './tecnico.service';
import { TecnicoController } from './tecnico.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Tecnico, TecnicoSchema } from './schemas/tecnico.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Tecnico.name, schema: TecnicoSchema }
    ])
  ],
  controllers: [TecnicoController],
  providers: [TecnicoService],
  exports: [MongooseModule]
})
export class TecnicoModule { }
