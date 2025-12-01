import { IsBoolean, IsEmail, IsOptional, IsString, MinLength } from "class-validator";

export class CreateTecnicoDto {
    @IsString()
    @MinLength(1)
    nombre: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(1)
    especialidad: string;

    @IsBoolean()
    @IsOptional()
    activo: boolean;

}