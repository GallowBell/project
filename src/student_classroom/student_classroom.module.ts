import { Module } from '@nestjs/common';
import { StudentClassroomService } from './student_classroom.service';
import { StudentClassroomController } from './student_classroom.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentClassroom } from './entities/student_classroom.entity';
import { Student } from 'src/students/entities/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StudentClassroom, Student])],
  controllers: [StudentClassroomController],
  providers: [StudentClassroomService],
})
export class StudentClassroomModule {}
