import { Module } from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { ClassroomController } from './classroom.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity';
import { StudentClassroom } from 'src/student_classroom/entities/student_classroom.entity';
import { Student } from 'src/students/entities/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Classroom, StudentClassroom, Student])],
  controllers: [ClassroomController],
  providers: [ClassroomService],
})
export class ClassroomModule {}
