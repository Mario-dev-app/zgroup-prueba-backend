import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { OrdenService } from './orden.service';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { PaginatorDto } from 'src/common/dtos';
import { IsObjectIdPipe } from '@nestjs/mongoose';
import { UpdateOrdenDto } from './dto/update-orden.dto';

@Controller('ordenes')
export class OrdenController {
  constructor(private readonly ordenService: OrdenService) {}

  @Get()
  findByPaginatorAndFilters(
    @Query() paginatorDto: PaginatorDto
  ) {
    return this.ordenService.findByPaginatorAndFilters(paginatorDto);
  }

  @Get(':id')
  findById(
    @Param('id', IsObjectIdPipe) id: string
  ) {
    return this.ordenService.findById(id);
  }

  @Post()
  create(
    @Body() createOrdenDto: CreateOrdenDto
  ) {
    return this.ordenService.create(createOrdenDto);
  }

  @Patch(':id/estado')
  update(
    @Param('id', IsObjectIdPipe) id: string,
    @Body() updateOrdenDto: UpdateOrdenDto
  ) {
    return this.ordenService.update(updateOrdenDto, id);
  }
}
