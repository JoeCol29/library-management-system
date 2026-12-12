import { ConflictException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  const mockPrisma = {
    booking: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  };

  let service: BookingsService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new BookingsService(mockPrisma as any);
  });

  it('throws ConflictException (409) when a space already has an overlapping booking', async () => {
    mockPrisma.booking.findFirst.mockResolvedValue({ id: 99 });

    await expect(
      service.create(1, {
        spaceId: 1,
        date: '2026-12-20',
        startTime: '10:00',
        endTime: '12:00',
      }),
    ).rejects.toThrow(ConflictException);
    expect(mockPrisma.booking.create).not.toHaveBeenCalled();
  });

  it('creates a booking when no overlapping slot exists', async () => {
    mockPrisma.booking.findFirst.mockResolvedValue(null);
    mockPrisma.booking.create.mockResolvedValue({ id: 1, spaceId: 1 });

    const result = await service.create(1, {
      spaceId: 1,
      date: '2026-12-20',
      startTime: '14:00',
      endTime: '15:00',
    });

    expect(result).toEqual({ id: 1, spaceId: 1 });
    expect(mockPrisma.booking.create).toHaveBeenCalledTimes(1);
  });
});
