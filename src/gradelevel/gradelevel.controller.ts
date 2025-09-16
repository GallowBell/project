import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { GradelevelService } from './gradelevel.service';
import { CreateGradelevelDto } from './dto/create-gradelevel.dto';
import { UpdateGradelevelDto } from './dto/update-gradelevel.dto';

@Controller('gradelevel')
export class GradelevelController {
  constructor(private readonly gradelevelService: GradelevelService) {}

  @Post()
  create(@Body() createGradelevelDto: CreateGradelevelDto) {
    return this.gradelevelService.create(createGradelevelDto);
  }

  @Get()
  findAll() {
    return this.gradelevelService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gradelevelService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateGradelevelDto: UpdateGradelevelDto,
  ) {
    return this.gradelevelService.update(+id, updateGradelevelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gradelevelService.remove(+id);
  }
}
