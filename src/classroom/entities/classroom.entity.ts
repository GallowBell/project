import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { StudentClassroom } from 'src/student_classroom/entities/student_classroom.entity';

@Entity('classroom')
export class Classroom {
  @PrimaryGeneratedColumn()
  classroomid: number;

  @OneToMany(
    () => StudentClassroom,
    (studentClassroom) => studentClassroom.classroom,
  )
  studentClassrooms: StudentClassroom[];

  @Column({ length: 50 })
  classname: string;

  @Column()
  academic_year: number;

  @Column({ length: 100 })
  homeroom_teacher: string;
}
