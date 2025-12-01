import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Tecnico } from './schemas/tecnico.schema';
import { Model } from 'mongoose';
import { CreateTecnicoDto } from './dto/create-tecnico.dto';

@Injectable()
export class TecnicoService {

    constructor(
        @InjectModel(Tecnico.name)
        private readonly tecnicoModel: Model<Tecnico>
    ) {}

    async create(createTecnicoDto: CreateTecnicoDto) {
        try {
            const createdTecnico = await this.tecnicoModel.create(createTecnicoDto);
            return createdTecnico;
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}
