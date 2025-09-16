import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';
import { Classroom } from './entities/classroom.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ClassroomService {
  constructor(
    @InjectRepository(Classroom)
    private classroomRepository: Repository<Classroom>,
  ) {}

  create(createClassroomDto: CreateClassroomDto) {
    const classroom = this.classroomRepository.create(createClassroomDto);
    return this.classroomRepository.save(classroom);
  }

  async findAll() {
    const data = await this.classroomRepository.find({
      relations: [
        'studentClassrooms.student.gender',
        'studentClassrooms.student.prefix',
        'studentClassrooms.student.gradelevel',
      ],
    });
    return data;
  }

  findOne(id: number) {
    return this.classroomRepository.findOne({
      where: { classroomid: id },
    });
  }

  searchClassroom(query: string): Promise<Classroom[]> {
    if (!query || typeof query !== 'string' || query.trim() === '') {
      throw new BadRequestException('Invalid search query');
    }
    const search = query.trim();

    return this.classroomRepository
      .createQueryBuilder('C')
      .leftJoinAndSelect('C.studentClassrooms', 'SC')
      .leftJoinAndSelect('SC.student', 'S')
      .leftJoinAndSelect('S.gender', 'gender')
      .leftJoinAndSelect('S.prefix', 'prefix')
      .leftJoinAndSelect('S.gradelevel', 'gradelevel')
      .where('C.classname LIKE :search', { search: `%${search}%` })
      .orWhere('C.homeroom_teacher LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('C.classroomid LIKE :search', {
        search: `%${search}%`,
      })
      .orWhere('C.academic_year LIKE :search', {
        search: `%${search}%`,
      })
      .getMany();
  }

  async update(id: number, updateClassroomDto: UpdateClassroomDto) {
    const existingClassroom = await this.classroomRepository.findOne({
      where: { classroomid: id },
    });

    if (!existingClassroom) {
      throw new NotFoundException(`Classroom with ID ${id} not found`);
    }
    return this.classroomRepository.update(
      { classroomid: id },
      updateClassroomDto,
    );
  }

  remove(id: number) {
    return this.classroomRepository.delete({ classroomid: id });
  }
}
