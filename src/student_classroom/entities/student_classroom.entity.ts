import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
  OneToMany,
  JoinTable,
} from 'typeorm';
import { Student } from 'src/students/entities/student.entity';
import { Classroom } from 'src/classroom/entities/classroom.entity';

@Entity('student_classroom')
export class StudentClassroom {
  @PrimaryGeneratedColumn()
  student_classroom_id: number;

  @Column()
  studentid: number;

  @ManyToOne(() => Student, (student) => student.studentid)
  @JoinColumn({ name: 'studentid' })
  student: Student;

  @Column()
  classroomid: number;

  @ManyToOne(() => Classroom, (classroom) => classroom.classroomid)
  @JoinColumn({ name: 'classroomid' })
  classroom: Classroom;
}
