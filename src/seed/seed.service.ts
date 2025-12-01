import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tecnico } from 'src/modules/tecnico/schemas/tecnico.schema';
import { ordenes, tecnicos } from './data';
import { Orden } from 'src/modules/orden/schemas/orden.schema';

@Injectable()
export class SeedService {

    constructor(
        @InjectModel(Tecnico.name)
        private readonly tecnicoModel: Model<Tecnico>,
        @InjectModel(Orden.name)
        private readonly ordenModel: Model<Orden>
    ) { }

    async run() {
        /* Inserción de técnicos */
        const tecnicoCounter = await this.tecnicoModel.countDocuments({});
        const tecnicosIds: string[] = [];
        if (tecnicoCounter === 0) {
            for (const tecnico of tecnicos) {
                const tecnicoCreated = await this.tecnicoModel.create({
                    nombre: tecnico.nombre,
                    email: tecnico.email,
                    especialidad: tecnico.especialidad
                });
                tecnicosIds.push(tecnicoCreated._id.toString());
            }
        }

        /* Inserción de órdenes */
        const ordenesCounter = await this.ordenModel.countDocuments({});
        if (ordenesCounter === 0) {
            for (const orden of ordenes) {
                await this.ordenModel.create({
                    titulo: orden.titulo,
                    descripcion: orden.descripcion,
                    cliente: orden.cliente,
                    tecnico_asignado: tecnicosIds[Math.floor(Math.random() * 3)],
                    estado: orden.estado,
                    prioridad: orden.prioridad,
                    fecha_creacion: new Date(orden.fecha_creacion)
                });
            }
        }
    }
}
