import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Gender } from 'src/gender/entities/gender.entity';
import { Prefix } from 'src/prefix/entities/prefix.entity';
import { GradeLevel } from 'src/Entities/gradelevel.entity';
import { StudentClassroom } from 'src/student_classroom/entities/student_classroom.entity';

@Module({
  controllers: [StudentsController],
  providers: [StudentsService],
  imports: [
    TypeOrmModule.forFeature([
      Student,
      Gender,
      Prefix,
      GradeLevel,
      StudentClassroom,
    ]),
  ],
})
export class StudentsModule {}
