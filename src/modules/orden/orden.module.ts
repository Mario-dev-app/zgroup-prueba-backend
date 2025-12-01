import { Module } from '@nestjs/common';
import { OrdenService } from './orden.service';
import { OrdenController } from './orden.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Orden, OrdenSchema } from './schemas/orden.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Orden.name, schema: OrdenSchema }
    ])
  ],
  controllers: [OrdenController],
  providers: [OrdenService],
  exports: [
    MongooseModule
  ]
})
export class OrdenModule { }
