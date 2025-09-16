import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gradelevel')
export class GradeLevel {
  @PrimaryGeneratedColumn()
  gradelevelid: number;

  @Column({ length: 10 })
  levelname: string;
}
