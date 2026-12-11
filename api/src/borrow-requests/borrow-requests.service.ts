import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const DEFAULT_LOAN_DAYS = 14;
const DEFAULT_RATE_PER_DAY = 1.5;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const ids = dto.bookIds?.length
      ? dto.bookIds
      : dto.bookId
        ? [dto.bookId]
        : [];

    if (ids.length === 0) {
      throw new BadRequestException('Provide bookId or bookIds from your reading list.');
    }

    const uniqueIds = [...new Set(ids.map(Number))];
    const created = await Promise.all(
      uniqueIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId, status: BorrowStatus.PENDING },
          include: { book: true, user: { select: { id: true, email: true, name: true } } },
        }),
      ),
    );

    return dto.bookIds ? created : created[0];
  }

  findForUser(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAllAdmin() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: { select: { id: true, email: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(
    id: number,
    status: BorrowStatus,
    ratePerDay = DEFAULT_RATE_PER_DAY,
  ) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Borrow request not found.');
    }

    if (status === BorrowStatus.APPROVED) {
      const dueDate = new Date(Date.now() + DEFAULT_LOAN_DAYS * 24 * 60 * 60 * 1000);
      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status, dueDate },
        include: { book: true, user: { select: { id: true, email: true, name: true } } },
      });
    }

    if (status === BorrowStatus.RETURNED) {
      const returnDate = new Date();
      const dueDate = existing.dueDate ?? returnDate;
      const fineAmount = calculateFine(dueDate, returnDate, ratePerDay);

      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status, returnDate, fineAmount },
        include: { book: true, user: { select: { id: true, email: true, name: true } } },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status },
      include: { book: true, user: { select: { id: true, email: true, name: true } } },
    });
  }
}
