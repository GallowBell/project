import { IsNotEmpty } from 'class-validator';

export class CreateStudentClassroomDto {
  @IsNotEmpty()
  studentid: number;

  @IsNotEmpty()
  classroomid: number;
}
