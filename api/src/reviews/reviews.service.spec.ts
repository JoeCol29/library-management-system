import { NotFoundException } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

describe('ReviewsService', () => {
  const mockPrisma = {
    review: {
      findMany: jest.fn(),
      upsert: jest.fn(),
    },
    book: {
      findUnique: jest.fn(),
    },
  };

  let service: ReviewsService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ReviewsService(mockPrisma as any);
  });

  it('computes averageRating and totalReviews accurately', async () => {
    mockPrisma.review.findMany.mockResolvedValue([
      { id: 1, rating: 5, comment: 'Great!' },
      { id: 2, rating: 4, comment: 'Solid read' },
    ]);

    const result = await service.findByBook(1);
    expect(result.averageRating).toBe(4.5);
    expect(result.totalReviews).toBe(2);
  });

  it('throws NotFoundException when reviewing a non-existent book', async () => {
    mockPrisma.book.findUnique.mockResolvedValue(null);

    await expect(
      service.upsertReview(999, 1, { rating: 5, comment: 'Test' }),
    ).rejects.toThrow(NotFoundException);
  });
});
