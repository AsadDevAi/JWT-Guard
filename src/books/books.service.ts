import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  getBooks() {
    return this.prisma.book.findMany();
  }

  async getBook(id: number) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Kitob topilmadi');
    return book;
  }

  createBook(data: CreateBookDto) {
    return this.prisma.book.create({ data });
  }

  async updateBook(id: number, data: UpdateBookDto) {
    await this.getBook(id);
    return this.prisma.book.update({ where: { id }, data });
  }

  async deleteBook(id: number) {
    await this.getBook(id);
    return this.prisma.book.delete({ where: { id } });
  }
}
