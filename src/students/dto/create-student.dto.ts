import { IsNotEmpty, IsNumber, IsDateString } from 'class-validator';

export class CreateStudentDto {
  @IsNotEmpty()
  firstname: string;

  @IsNotEmpty()
  lastname: string;

  @IsNotEmpty()
  @IsNumber()
  genderid: number;

  @IsNotEmpty()
  @IsNumber()
  prefixid: number;

  @IsNotEmpty()
  @IsNumber()
  gradelevelid: number;

  @IsNotEmpty()
  @IsDateString()
  birthdate: Date;
}
