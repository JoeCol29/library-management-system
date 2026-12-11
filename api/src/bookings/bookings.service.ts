import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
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
        status: BookingStatus.CONFIRMED,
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
      include: { space: true },
    });
  }

  findForUser(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId, status: BookingStatus.CONFIRMED },
      include: { space: true },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }

  findAllAdmin() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: { select: { id: true, email: true, name: true } },
      },
      orderBy: [{ date: 'desc' }, { startTime: 'asc' }],
    });
  }

  async cancel(userId: number, bookingId: number) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found.');
    }
    if (booking.userId !== userId) {
      throw new ForbiddenException('You can only cancel your own bookings.');
    }

    return this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: BookingStatus.CANCELLED },
    });
  }
}
