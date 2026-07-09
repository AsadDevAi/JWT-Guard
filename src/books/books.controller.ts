import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@UseGuards(JwtAuthGuard)
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getBooks() {
    return this.booksService.getBooks();
  }

  @Get(':id')
  getBook(@Param('id') id: string) {
    return this.booksService.getBook(Number(id));
  }

  @Post()
  createBook(@Body() body: CreateBookDto) {
    return this.booksService.createBook(body);
  }

  @Patch(':id')
  updateBook(@Param('id') id: string, @Body() body: UpdateBookDto) {
    return this.booksService.updateBook(Number(id), body);
  }

  @Delete(':id')
  deleteBook(@Param('id') id: string) {
    return this.booksService.deleteBook(Number(id));
  }
}
