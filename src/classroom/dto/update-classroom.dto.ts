import { PartialType } from '@nestjs/mapped-types';
import { CreateClassroomDto } from './create-classroom.dto';
import { IsNumber, IsString, Min, Max } from 'class-validator';

export class UpdateClassroomDto extends PartialType(CreateClassroomDto) {
  @IsString()
  classname?: string;

  @IsNumber()
  @Min(1900, { message: 'Academic year must be at least 1900' })
  @Max(2100, { message: 'Academic year must not exceed 2100' })
  academic_year?: number;

  @IsString()
  homeroom_teacher?: string;
}
