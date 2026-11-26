export const calculateQuote = (
  hourlyRate: number,
  numDays: number,
  discount: number,
) => {
  const dailyRate = hourlyRate * 8;
  const fullMonths = Math.floor(numDays / 22);
  const remainingDays = numDays % 22;
  const fullMonthsCost = fullMonths * 22 * dailyRate;
  const remainingDaysCost = remainingDays * dailyRate;
  const discountSavings = fullMonthsCost * (discount / 100);
  const total = fullMonthsCost - discountSavings + remainingDaysCost;
  const roundedTotal = Math.ceil(total);

  return {
    dailyRate,
    fullMonths,
    remainingDays,
    fullMonthsCost,
    remainingDaysCost,
    discountSavings,
    total,
    roundedTotal,
  };
};
