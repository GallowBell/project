import { Injectable } from '@nestjs/common';
import { CreateGenderDto } from './dto/create-gender.dto';
import { UpdateGenderDto } from './dto/update-gender.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Gender } from './entities/gender.entity';

@Injectable()
export class GenderService {
  constructor(
    @InjectRepository(Gender)
    private readonly genderRepository: Repository<Gender>,
  ) {}
  create(createGenderDto: CreateGenderDto) {
    return this.genderRepository.save(createGenderDto);
  }

  findAll() {
    return this.genderRepository.find();
  }

  findOne(id: number) {
    return this.genderRepository.findOne({ where: { genderid: id } });
  }

  update(id: number, updateGenderDto: UpdateGenderDto) {
    return this.genderRepository.update(id, updateGenderDto);
  }

  remove(id: number) {
    return this.genderRepository.delete(id);
  }
}
