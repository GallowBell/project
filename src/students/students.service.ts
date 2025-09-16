import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';
import { StudentClassroom } from 'src/student_classroom/entities/student_classroom.entity';
import { Gender } from 'src/gender/entities/gender.entity';
import { Prefix } from 'src/prefix/entities/prefix.entity';
import { GradeLevel } from 'src/gradelevel/entities/gradelevel.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(StudentClassroom)
    private studentClassroomRepository: Repository<StudentClassroom>,
    @InjectRepository(Gender)
    private genderRepository: Repository<Gender>,
    @InjectRepository(Prefix)
    private prefixRepository: Repository<Prefix>,
    @InjectRepository(GradeLevel)
    private gradeLevelRepository: Repository<GradeLevel>,
  ) {}

  create(createStudentDto: CreateStudentDto) {
    const student = this.studentRepository.create(createStudentDto);
    return this.studentRepository.save(student);
  }

  findAll(): Promise<Student[]> {
    return this.studentRepository.find({
      relations: ['gender', 'prefix', 'gradelevel'],
    });
  }

  findOne(id: number): Promise<Student> {
    if (!id || isNaN(id) || id <= 0) {
      throw new BadRequestException('Invalid student ID');
    }
    return this.studentRepository.findOne({
      where: { studentid: id },
      relations: ['gender', 'prefix', 'gradelevel'],
    });
  }

  searchStudents(query: string): Promise<Student[]> {
    if (!query || typeof query !== 'string' || query.trim() === '') {
      throw new BadRequestException('Invalid search query');
    }
    const search = query.trim();

    return this.studentRepository
      .createQueryBuilder('S')
      .leftJoinAndSelect('S.gender', 'GE')
      .leftJoinAndSelect('S.prefix', 'P')
      .leftJoinAndSelect('S.gradelevel', 'GR')
      .where('S.firstname LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('S.lastname LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('S.studentid LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('S.birthdate LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('GR.levelname LIKE :search', {
        search: `${search}%`,
      })
      .orWhere('GE.gendername LIKE :search', {
        search: `${search}%`,
      })
      .orWhere('P.prefixname LIKE :search', {
        search: `${search}%`,
      })
      .getMany();
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const existingStudent = await this.studentRepository.findOne({
      where: { studentid: id },
    });

    if (!existingStudent) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    if (updateStudentDto?.genderid) {
      const gender = await this.genderRepository.findOne({
        where: { genderid: updateStudentDto.genderid },
      });
      if (!gender) {
        throw new NotFoundException(
          `Gender with ID ${updateStudentDto.genderid} not found`,
        );
      }
    }

    if (updateStudentDto?.prefixid) {
      const prefix = await this.prefixRepository.findOne({
        where: { prefixid: updateStudentDto.prefixid },
      });
      if (!prefix) {
        throw new NotFoundException(
          `Prefix with ID ${updateStudentDto.prefixid} not found`,
        );
      }
    }

    if (updateStudentDto?.gradelevelid) {
      const gradelevel = await this.gradeLevelRepository.findOne({
        where: { gradelevelid: updateStudentDto.gradelevelid },
      });
      if (!gradelevel) {
        throw new NotFoundException(
          `GradeLevel with ID ${updateStudentDto.gradelevelid} not found`,
        );
      }
    }

    return this.studentRepository.update({ studentid: id }, updateStudentDto);
  }

  async remove(id: number) {
    await this.studentClassroomRepository.delete({ studentid: id });
    const result = await this.studentRepository.delete({ studentid: id });
    if (result.affected === 0) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    return this.studentRepository.delete({ studentid: id });
  }
}
