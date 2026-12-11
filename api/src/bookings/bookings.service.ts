import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    dto: { spaceId: number; date: string; startTime: string; endTime: string },
  ) {
    if (!dto.spaceId || !dto.date || !dto.startTime || !dto.endTime) {
      throw new BadRequestException('All booking fields are required.');
    }
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException('End time must be after start time.');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: Number(dto.spaceId),
        date: dto.date,
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    });

    if (conflict) {
      throw new ConflictException('This time slot is already booked.');
    }

    return this.prisma.booking.create({
      data: {
        spaceId: Number(dto.spaceId),
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        userId,
      },
    });
  }

  findForUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }
}
