import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('classroom')
export class Classroom {
  @PrimaryGeneratedColumn()
  classroomid: number;

  @Column({ length: 50 })
  classname: string;

  @Column()
  academic_year: number;

  @Column({ length: 100 })
  homeroom_teacher: string;
}
