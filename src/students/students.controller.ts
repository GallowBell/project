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
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  async create(@Body() createStudentDto: CreateStudentDto) {
    const result = await this.studentsService.create(createStudentDto);
    return {
      statusCode: HttpStatus.CREATED,
      message: HttpStatus[HttpStatus.CREATED],
      data: result,
    };
  }

  @Get()
  async findAll() {
    const result = await this.studentsService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Get('search')
  async findByName(@Query('query') query: string) {
    const result = await this.studentsService.searchStudents(query);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    const result = await this.studentsService.findOne(+id);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    const result = await this.studentsService.update(+id, updateStudentDto);
    if (result.affected === 0) {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Update not success with studentid ${id}`,
      };
    }
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const result = await this.studentsService.remove(+id);
    return {
      statusCode: HttpStatus.OK,
      message: HttpStatus[HttpStatus.OK],
      data: result,
    };
  }
}
