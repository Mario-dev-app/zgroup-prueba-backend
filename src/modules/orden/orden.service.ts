import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Orden } from './schemas/orden.schema';
import { Model, Types } from 'mongoose';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { PaginatorDto } from 'src/common/dtos';
import * as moment from 'moment';
import { UpdateOrdenDto } from './dto/update-orden.dto';

@Injectable()
export class OrdenService {

    constructor(
        @InjectModel(Orden.name)
        private readonly ordenModel: Model<Orden>
    ) { }

    async findByPaginatorAndFilters(paginatorDto: PaginatorDto) {
        try {
            const { page, limit, estado, fecha, tecnico } = paginatorDto;

            const filters: any = {};

            if (estado) filters.estado = estado;
            if (fecha) {
                const start = moment(fecha).utc();
                const end = moment(fecha).utc().endOf('day');

                filters.fecha_creacion = { $gte: start, $lte: end };
            }
            if (tecnico) filters.tecnico_asignado = new Types.ObjectId(tecnico);


            const skip = (page! - 1) * limit!;

            const findedOrdenes = await this.ordenModel.find(filters).limit(limit!).skip(skip).populate('tecnico_asignado');
            const totalRecords = await this.ordenModel.countDocuments(filters);
            const totalPages = Math.ceil(totalRecords / limit!);
            return {
                data: findedOrdenes,
                meta: {
                    page,
                    totalPages,
                    totalRecords
                }
            };
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    async findById(id: string) {
        const findedOrden = await this.ordenModel.findOne({ _id: new Types.ObjectId(id) }).populate('tecnico_asignado');

        if (!findedOrden) throw new NotFoundException(`No se encontró orden con ID ${id}`);

        return findedOrden;
    }

    async create(createOrdenDto: CreateOrdenDto) {
        try {
            const createdOrden = await this.ordenModel.create(createOrdenDto);
            return createdOrden;
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    async update(updateOrdenDto: UpdateOrdenDto, id: string) {
        await this.findById(id);

        try {
            const updatedOrden = await this.ordenModel.findByIdAndUpdate(id, updateOrdenDto, { new: true });
            return updatedOrden;
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }
}
