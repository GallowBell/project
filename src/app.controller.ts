import {
  Controller,
  Get,
  /* Post,
  Body,
  Param,
  ParseIntPipe, */
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/')
  getHello(): string {
    return this.appService.getHello();
  }

  /* @Get('student')
  async getStudents(): Promise<Student[]> {
    return this.studentService.findAll();
  }
 */
  /* @Get('users')
  async getUsers(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Get('users/active')
  async getActiveUsers(): Promise<User[]> {
    return this.userService.findActiveUsers();
  }

  @Get('users/count')
  async getUserCount(): Promise<{ count: number }> {
    const count = await this.userService.getUserCount();
    return { count };
  }

  @Get('users/:id')
  async getUserById(@Param('id', ParseIntPipe) id: number): Promise<User> {
    return this.userService.findOne(id);
  }

  @Get('users/search/:name')
  async searchUsersByName(@Param('name') name: string): Promise<User[]> {
    return this.userService.findUsersByNamePattern(name);
  }

  @Post('users')
  async createUser(@Body() userData: Partial<User>): Promise<User> {
    return this.userService.create(userData);
  } */

  @Get('/dd')
  dd(): Array<number> {
    return [1, 2, 3, 4];
  }

  @Get('/obj')
  obj(): object {
    return {
      name: 'dd',
      age: 18,
    };
  }
}
