import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('prefix')
export class Prefix {
  @PrimaryGeneratedColumn()
  prefixid: number;

  @Column({ length: 10 })
  prefixname: string;
}
