import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async findByBook(bookId: number) {
    const reviews = await this.prisma.review.findMany({
      where: { bookId },
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });

    const averageRating =
      reviews.length > 0
        ? Number(
            (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
          )
        : 0;

    return { averageRating, totalReviews: reviews.length, reviews };
  }

  async upsertReview(bookId: number, userId: number, dto: CreateReviewDto) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId } });
    if (!book) {
      throw new NotFoundException('Book not found.');
    }

    return this.prisma.review.upsert({
      where: { bookId_userId: { bookId, userId } },
      update: { rating: dto.rating, comment: dto.comment },
      create: { bookId, userId, rating: dto.rating, comment: dto.comment },
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }
}
