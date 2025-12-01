import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({
    timestamps: {
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_actualizacion'
    }, collection: 'tecnicos'
})
export class Tecnico {

    @Prop({ required: true })
    nombre: string;

    @Prop({ required: true })
    email: string;

    @Prop({ required: true })
    especialidad: string;

    @Prop({ required: false, default: true })
    activo: boolean;
}

export const TecnicoSchema = SchemaFactory.createForClass(Tecnico);