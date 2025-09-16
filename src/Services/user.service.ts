import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../Entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // Find all users
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  // Find user by ID
  async findOne(id: number): Promise<User> {
    return this.userRepository.findOne({ where: { id } });
  }

  // Find user by email
  async findByEmail(email: string): Promise<User> {
    return this.userRepository.findOne({ where: { email } });
  }

  // Create a new user
  async create(userData: Partial<User>): Promise<User> {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }

  // Update user
  async update(id: number, userData: Partial<User>): Promise<User> {
    await this.userRepository.update(id, userData);
    return this.findOne(id);
  }

  // Delete user
  async remove(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }

  // Find active users
  async findActiveUsers(): Promise<User[]> {
    return this.userRepository.find({ where: { isActive: true } });
  }

  // Custom query example - Count users
  async getUserCount(): Promise<number> {
    return this.userRepository.count();
  }

  // Custom query with query builder
  async findUsersByNamePattern(pattern: string): Promise<User[]> {
    return this.userRepository
      .createQueryBuilder('user')
      .where('user.name LIKE :pattern', { pattern: `%${pattern}%` })
      .getMany();
  }
}
