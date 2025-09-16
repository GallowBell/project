import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Gender } from 'src/gender/entities/gender.entity';
import { Prefix } from 'src/prefix/entities/prefix.entity';
import { GradeLevel } from 'src/gradelevel/entities/gradelevel.entity';

@Entity('student')
export class Student {
  @PrimaryGeneratedColumn()
  studentid: number;

  @Column()
  prefixid: number;

  @ManyToOne(() => Prefix)
  @JoinColumn({ name: 'prefixid' })
  prefix: Prefix;

  @Column({ length: 50 })
  firstname: string;

  @Column({ length: 50 })
  lastname: string;

  @Column()
  genderid: number;

  @ManyToOne(() => Gender)
  @JoinColumn({ name: 'genderid' })
  gender: Gender;

  @Column({ type: 'timestamp' })
  birthdate: Date;

  @Column()
  gradelevelid: number;

  @ManyToOne(() => GradeLevel)
  @JoinColumn({ name: 'gradelevelid' })
  gradelevel: GradeLevel;
}
