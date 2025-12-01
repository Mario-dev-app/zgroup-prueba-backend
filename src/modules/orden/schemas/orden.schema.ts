import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Tecnico } from "src/modules/tecnico/schemas/tecnico.schema";
import { EstadoEnum, PrioridadEnum } from "../enums";
import { toUTC5 } from "src/common/utils";

@Schema({
    timestamps: {
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_actualizacion',
    }, collection: 'ordenes'
})
export class Orden {

    @Prop({ required: true })
    titulo: string;

    @Prop({ required: true })
    descripcion: string;

    @Prop({ required: true })
    cliente: string;

    @Prop({ type: Types.ObjectId, required: true, ref: Tecnico.name })
    tecnico_asignado: Types.ObjectId;

    @Prop({ required: false, enum: EstadoEnum, default: EstadoEnum.Pendiente })
    estado?: string;

    @Prop({ required: true, enum: PrioridadEnum })
    prioridad: string;

    @Prop()
    fecha_creacion: Date;

    @Prop()
    fecha_actualizacion: Date;
}

export const OrdenSchema = SchemaFactory.createForClass(Orden);

OrdenSchema.pre('save', function (next) {
    const orden = this as Orden;
    orden.tecnico_asignado = new Types.ObjectId(orden.tecnico_asignado);
    orden.fecha_creacion = toUTC5(orden.fecha_creacion);
    orden.fecha_actualizacion = toUTC5(orden.fecha_actualizacion);
    next();
});