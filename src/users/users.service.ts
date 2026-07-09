import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  getUsers() {
    return this.prisma.user.findMany();
  }

  async getUser(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');
    return user;
  }

  createUser(data: CreateUserDto) {
    return this.prisma.user.create({ data });
  }

  async updateUser(id: number, data: UpdateUserDto) {
    await this.getUser(id);
    return this.prisma.user.update({ where: { id }, data });
  }

  async deleteUser(id: number) {
    await this.getUser(id);
    return this.prisma.user.delete({ where: { id } });
  }
}
