import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppResolver } from './app.resolver';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
/* import { Student } from './Entities/student.entity'; */
import { StudentsModule } from './students/students.module';
import { ClassroomModule } from './classroom/classroom.module';
import { GenderModule } from './gender/gender.module';
import { PrefixModule } from './prefix/prefix.module';
import { GradelevelModule } from './gradelevel/gradelevel.module';
import { StudentClassroomModule } from './student_classroom/student_classroom.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      graphiql: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [join(__dirname, '**', '*.entity.{ts,js}')],
      /* synchronize: true, */
    }),
    StudentsModule,
    ClassroomModule,
    GenderModule,
    PrefixModule,
    GradelevelModule,
    StudentClassroomModule,
  ],
  controllers: [AppController],
  providers: [AppService, AppResolver],
})
export class AppModule {}
