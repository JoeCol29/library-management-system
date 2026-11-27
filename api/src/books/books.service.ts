import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBookDto) {
    const existingIsbn = await this.prisma.book.findUnique({ where: { isbn: dto.isbn } });
    if (existingIsbn) throw new ConflictException('A book with this ISBN already exists');

    const genre = await this.prisma.genre.findUnique({ where: { id: dto.genreId } });
    if (!genre) throw new NotFoundException(`Genre #${dto.genreId} not found`);

    return this.prisma.book.create({
      data: {
        ...dto,
        available: dto.totalCopies,
      },
      include: { genre: true },
    });
  }

  async findAll(query: { genreId?: string; search?: string; page?: string; limit?: string }) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Number(query.limit) || 10);
    const skip = (page - 1) * limit;

    const where: any = {};

    if (query.genreId) {
      where.genreId = Number(query.genreId);
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search } },
        { author: { contains: query.search } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        include: { genre: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true },
    });
    if (!book) throw new NotFoundException(`Book #${id} not found`);
    return book;
  }

  async update(id: number, dto: UpdateBookDto) {
    await this.findOne(id);
    if (dto.genreId) {
      const genre = await this.prisma.genre.findUnique({ where: { id: dto.genreId } });
      if (!genre) throw new NotFoundException(`Genre #${dto.genreId} not found`);
    }
    return this.prisma.book.update({
      where: { id },
      data: dto,
      include: { genre: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.book.delete({ where: { id } });
  }
}
