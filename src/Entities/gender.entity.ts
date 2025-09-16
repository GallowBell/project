import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gender')
export class Gender {
  @PrimaryGeneratedColumn()
  genderid: number;

  @Column({ length: 10 })
  gendername: string;
}
