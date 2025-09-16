import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';
export class CreateClassroomDto {
  @IsNotEmpty()
  @IsString()
  classname: string;

  @IsNumber()
  @Min(1900, { message: 'Academic year must be at least 1900' })
  @Max(2100, { message: 'Academic year must not exceed 2100' })
  academic_year: number;

  @IsNotEmpty()
  @IsString()
  homeroom_teacher: string;
}
