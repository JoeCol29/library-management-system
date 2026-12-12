import { ConflictException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const count = await this.prisma.book.count();
    if (count === 0) {
      const fiction = await this.prisma.genre.upsert({
        where: { name: 'Fiction' },
        update: {},
        create: { name: 'Fiction', description: 'Literary and contemporary fiction' },
      });
      const scifi = await this.prisma.genre.upsert({
        where: { name: 'Science Fiction' },
        update: {},
        create: { name: 'Science Fiction', description: 'Speculative and futuristic worlds' },
      });
      const tech = await this.prisma.genre.upsert({
        where: { name: 'Technology' },
        update: {},
        create: { name: 'Technology', description: 'Software engineering and computer science' },
      });
      const history = await this.prisma.genre.upsert({
        where: { name: 'History' },
        update: {},
        create: { name: 'History', description: 'World history and biographies' },
      });

      await this.prisma.book.createMany({
        data: [
          {
            title: 'Clean Code',
            author: 'Robert C. Martin',
            isbn: '978-0132350884',
            totalCopies: 5,
            available: 5,
            genreId: tech.id,
          },
          {
            title: 'Designing Data-Intensive Applications',
            author: 'Martin Kleppmann',
            isbn: '978-1449373320',
            totalCopies: 3,
            available: 3,
            genreId: tech.id,
          },
          {
            title: 'Dune',
            author: 'Frank Herbert',
            isbn: '978-0441172719',
            totalCopies: 4,
            available: 4,
            genreId: scifi.id,
          },
          {
            title: 'The Left Hand of Darkness',
            author: 'Ursula K. Le Guin',
            isbn: '978-0441478125',
            totalCopies: 2,
            available: 2,
            genreId: scifi.id,
          },
          {
            title: 'Things Fall Apart',
            author: 'Chinua Achebe',
            isbn: '978-0385474542',
            totalCopies: 6,
            available: 6,
            genreId: fiction.id,
          },
          {
            title: 'Sapiens: A Brief History of Humankind',
            author: 'Yuval Noah Harari',
            isbn: '978-0062316097',
            totalCopies: 4,
            available: 4,
            genreId: history.id,
          },
        ],
      });
    }
  }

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
