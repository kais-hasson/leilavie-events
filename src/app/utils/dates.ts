/** Today in New Jersey as YYYY-MM-DD, as the API counts it. */
export const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

/** The months, with the two digits they have in a date. */
export const MONTHS = Array.from({ length: 12 }, (_, index) => ({
  value: String(index + 1).padStart(2, '0'),
  name: new Date(2000, index, 1).toLocaleString('en-US', { month: 'short' }),
}));

/** Dec 2026, 2026, or nothing for every year. */
export const periodName = (year: string, month = '') =>
  [year && MONTHS.find(({ value }) => value === month)?.name, year].filter(Boolean).join(' ');

/** The years of these dates and this year, newest first. */
export const yearsOf = (dates: string[]) =>
  [...new Set([today(), ...dates].map((date) => date.slice(0, 4)))].sort().reverse();
