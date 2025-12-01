import { IsEnum, IsMongoId, IsOptional, IsString, MinLength } from "class-validator";
import { EstadoEnum, PrioridadEnum } from "../enums";

export class CreateOrdenDto {

    @IsString()
    @MinLength(1)
    titulo: string;

    @IsString()
    @MinLength(1)
    descripcion: string;

    @IsString()
    @MinLength(1)
    cliente: string;

    @IsMongoId()
    tecnico_asignado: string;

    @IsEnum(EstadoEnum)
    @IsOptional()
    estado?: string;

    @IsEnum(PrioridadEnum)
    @IsOptional()
    prioridad: string;

}