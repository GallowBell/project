import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsDateString,
} from 'class-validator';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
  @IsString()
  firstname?: string;

  @IsString()
  lastname?: string;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  genderid?: number;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  prefixid?: number;

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  gradelevelid?: number;

  @IsString()
  @IsDateString()
  birthdate?: Date;
}
