import { Controller, Get, Post, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { Student } from './../Entities/student.entity';
import { StudentService } from './../Services/student.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  create(@Res() res: Response) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  async getStudents(): Promise<Student[]> {
    return this.studentService.findAll();
  }
}
