export function computeProjection(
  startValue: number,
  startYear: number,
  rate: number,
  endYear = 2060
) {
  const years: { year: number; total: number }[] = [];
  for (let y = startYear; y <= endYear; y++) {
    const yearsSinceStart = y - startYear;
    const total = startValue * Math.pow(1 + rate, yearsSinceStart);
    years.push({ year: y, total: Number(total.toFixed(2)) });
  }
  return years;
}
