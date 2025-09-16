import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';

@Controller('classroom')
export class ClassroomController {
  constructor(private readonly classroomService: ClassroomService) {}

  @Post()
  async create(@Body() createClassroomDto: CreateClassroomDto) {
    const result = await this.classroomService.create(createClassroomDto);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Get()
  async findAll() {
    const result = await this.classroomService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Get('search')
  async findByName(@Query('query') query: string) {
    const result = await this.classroomService.searchClassroom(query);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.classroomService.findOne(+id);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateClassroomDto: UpdateClassroomDto,
  ) {
    const result = await this.classroomService.update(+id, updateClassroomDto);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const existingClassroom = await this.classroomService.findOne(+id);
    if (!existingClassroom) {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        message: 'Classroom not found',
      };
    }
    const result = await this.classroomService.remove(+id);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }
}
