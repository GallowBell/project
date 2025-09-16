import { Injectable } from '@nestjs/common';
import { CreatePrefixDto } from './dto/create-prefix.dto';
import { UpdatePrefixDto } from './dto/update-prefix.dto';
import { Prefix } from './entities/prefix.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PrefixService {
  constructor(
    @InjectRepository(Prefix)
    private prefixRepository: Repository<Prefix>,
  ) {}
  create(createPrefixDto: CreatePrefixDto) {
    return 'This action adds a new prefix';
  }

  findAll() {
    return this.prefixRepository.find();
  }

  findOne(id: number) {
    return this.prefixRepository.findOne({ where: { prefixid: id } });
  }

  update(id: number, updatePrefixDto: UpdatePrefixDto) {
    return `This action updates a #${id} prefix`;
  }

  remove(id: number) {
    return `This action removes a #${id} prefix`;
  }
}
