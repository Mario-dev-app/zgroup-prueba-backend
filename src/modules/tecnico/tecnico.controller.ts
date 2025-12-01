import { Body, Controller, Post } from '@nestjs/common';
import { TecnicoService } from './tecnico.service';
import { CreateTecnicoDto } from './dto/create-tecnico.dto';

@Controller('tecnicos')
export class TecnicoController {
  constructor(private readonly tecnicoService: TecnicoService) {}

  @Post()
  create(
    @Body() createTecnicoDto: CreateTecnicoDto
  ) {
    return this.tecnicoService.create(createTecnicoDto);
  }
}
