import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PrefixService } from './prefix.service';
import { CreatePrefixDto } from './dto/create-prefix.dto';
import { UpdatePrefixDto } from './dto/update-prefix.dto';

@Controller('prefix')
export class PrefixController {
  constructor(private readonly prefixService: PrefixService) {}

  @Post()
  create(@Body() createPrefixDto: CreatePrefixDto) {
    return this.prefixService.create(createPrefixDto);
  }

  @Get()
  findAll() {
    return this.prefixService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prefixService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePrefixDto: UpdatePrefixDto) {
    return this.prefixService.update(+id, updatePrefixDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prefixService.remove(+id);
  }
}
