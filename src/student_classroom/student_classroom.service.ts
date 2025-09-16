import { Injectable } from '@nestjs/common';
import { CreateStudentClassroomDto } from './dto/create-student_classroom.dto';
import { UpdateStudentClassroomDto } from './dto/update-student_classroom.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentClassroom } from 'src/student_classroom/entities/student_classroom.entity';

@Injectable()
export class StudentClassroomService {
  constructor(
    @InjectRepository(StudentClassroom)
    private studentClassroomRepository: Repository<StudentClassroom>,
  ) {}
  create(createStudentClassroomDto: CreateStudentClassroomDto) {
    const studentClassroom = this.studentClassroomRepository.create(
      createStudentClassroomDto,
    );
    return this.studentClassroomRepository.save(studentClassroom);
  }

  findAll() {
    return this.studentClassroomRepository.find({
      relations: [
        'student.gender',
        'student.prefix',
        'student.gradelevel',
        'classroom',
      ],
    });
  }

  findOne(id: number) {
    return this.studentClassroomRepository.findOne({
      where: { student_classroom_id: id },
      relations: [
        'student.gender',
        'student.prefix',
        'student.gradelevel',
        'classroom',
      ],
    });
  }

  update(id: number, updateStudentClassroomDto: UpdateStudentClassroomDto) {
    return this.studentClassroomRepository.update(
      id,
      updateStudentClassroomDto,
    );
  }

  remove(id: number) {
    return this.studentClassroomRepository.delete(id);
  }
}
