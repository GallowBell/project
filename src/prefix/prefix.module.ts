import { Module } from '@nestjs/common';
import { PrefixService } from './prefix.service';
import { PrefixController } from './prefix.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prefix } from './entities/prefix.entity';

@Module({
  controllers: [PrefixController],
  providers: [PrefixService],
  imports: [TypeOrmModule.forFeature([Prefix])],
})
export class PrefixModule {}
