import { Transform, Type } from "class-transformer";
import { IsBoolean, IsDate, IsEnum, IsMongoId, IsNumber, IsOptional } from "class-validator";
import { EstadoEnum } from "src/modules/orden/enums";

export class PaginatorDto {

    @IsNumber()
    @Type(() => Number)
    @IsOptional()
    page?: number = 1;

    @IsNumber()
    @Type(() => Number)
    @IsOptional()
    limit?: number = 5;

    @IsBoolean()
    @Transform(({ value }) => value === 'true' || value === true)
    @IsOptional()
    activo?: boolean = true;

    @IsEnum(EstadoEnum)
    @IsOptional()
    estado?: string;

    @IsDate()
    @Type(() => Date)
    @IsOptional()
    fecha?: Date;

    @IsMongoId()
    @IsOptional()
    tecnico?: string;
}