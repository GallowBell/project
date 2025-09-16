import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('student')
export class Student {
  @PrimaryGeneratedColumn()
  studentid: number;

  @Column()
  prefixid: number;

  @Column({ length: 50 })
  firstname: string;

  @Column({ length: 50 })
  lastname: string;

  @Column()
  genderid: number;

  @Column({ type: 'timestamp' })
  birthdate: Date;

  @Column()
  gradelevelid: number;
}
