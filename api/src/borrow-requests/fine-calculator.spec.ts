import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on or before the due date', () => {
    const dueDate = new Date('2026-12-15T12:00:00Z');
    const onTimeReturn = new Date('2026-12-15T10:00:00Z');
    const earlyReturn = new Date('2026-12-12T12:00:00Z');

    expect(calculateFine(dueDate, onTimeReturn, 2)).toBe(0);
    expect(calculateFine(dueDate, earlyReturn, 2)).toBe(0);
  });

  it('computes the late fine accurately based on days overdue and ratePerDay', () => {
    const dueDate = new Date('2026-12-10T12:00:00Z');
    const lateReturn = new Date('2026-12-13T12:00:00Z');

    expect(calculateFine(dueDate, lateReturn, 2.5)).toBe(7.5);
  });
});
