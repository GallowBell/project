import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { StudentClassroomService } from './student_classroom.service';
import { CreateStudentClassroomDto } from './dto/create-student_classroom.dto';
import { UpdateStudentClassroomDto } from './dto/update-student_classroom.dto';

@Controller('student-classroom')
export class StudentClassroomController {
  constructor(
    private readonly studentClassroomService: StudentClassroomService,
  ) {}

  @Post()
  create(@Body() createStudentClassroomDto: CreateStudentClassroomDto) {
    return this.studentClassroomService.create(createStudentClassroomDto);
  }

  @Get()
  findAll() {
    return this.studentClassroomService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentClassroomService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateStudentClassroomDto: UpdateStudentClassroomDto,
  ) {
    return this.studentClassroomService.update(+id, updateStudentClassroomDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentClassroomService.remove(+id);
  }
}
