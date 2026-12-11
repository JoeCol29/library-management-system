const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date | string,
  returnDate: Date | string,
  ratePerDay = 1.5,
): number {
  const due = new Date(dueDate).getTime();
  const returned = new Date(returnDate).getTime();

  if (Number.isNaN(due) || Number.isNaN(returned) || returned <= due) {
    return 0;
  }

  const daysLate = Math.ceil((returned - due) / MS_PER_DAY);
  return Number((daysLate * ratePerDay).toFixed(2));
}
