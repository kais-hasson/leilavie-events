const exact = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const short = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});

/** $1,234.50 */
export const money = (cents: number) => exact.format(cents / 100);

/** $1.2K, for the side of a chart */
export const shortMoney = (cents: number) => short.format(cents / 100);

export const toCents = (dollars: number | null) => Math.round((dollars ?? 0) * 100);

/** This percentage of the price, in cents. */
export const taxOf = (priceCents: number, percent: number) =>
  Math.round((priceCents * percent) / 100);

/** What is left of the price after the tax and the costs. */
export const profitOf = (row: {
  priceCents: number | null;
  taxCents: number | null;
  spentCents: number | null;
}) => (row.priceCents ?? 0) - (row.taxCents ?? 0) - (row.spentCents ?? 0);
