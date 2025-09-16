import { Injectable } from '@nestjs/common';
import { CreateGradelevelDto } from './dto/create-gradelevel.dto';
import { UpdateGradelevelDto } from './dto/update-gradelevel.dto';
import { GradeLevel } from './entities/gradelevel.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class GradelevelService {
  constructor(
    @InjectRepository(GradeLevel)
    private gradelevelRepository: Repository<GradeLevel>,
  ) {}
  create(createGradelevelDto: CreateGradelevelDto) {
    return this.gradelevelRepository.save(createGradelevelDto);
  }

  findAll() {
    return this.gradelevelRepository.find();
  }

  findOne(id: number) {
    return this.gradelevelRepository.findOne({ where: { gradelevelid: id } });
  }

  update(id: number, updateGradelevelDto: UpdateGradelevelDto) {
    return this.gradelevelRepository.update(
      { gradelevelid: id },
      updateGradelevelDto,
    );
  }

  remove(id: number) {
    return this.gradelevelRepository.delete({ gradelevelid: id });
  }
}
