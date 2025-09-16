import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('student_classroom')
export class StudentClassroom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  studentid: number;

  @Column()
  classroomid: number;
}
