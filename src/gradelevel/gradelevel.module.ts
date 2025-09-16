import { Module } from '@nestjs/common';
import { GradelevelService } from './gradelevel.service';
import { GradelevelController } from './gradelevel.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GradeLevel } from './entities/gradelevel.entity';

@Module({
  controllers: [GradelevelController],
  providers: [GradelevelService],
  imports: [TypeOrmModule.forFeature([GradeLevel])],
})
export class GradelevelModule {}
