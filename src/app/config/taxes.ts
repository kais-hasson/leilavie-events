/** A tax to choose for an appointment, as a percentage of its price. */
export interface Tax {
  name: string;
  percent: number;
}

/** The text that holds the taxes, as JSON. The API allows 2000 characters. */
export const TAXES_KEY = 'prices.taxes';
export const MAX_TAXES = 20;

export const isTax = ({ name, percent }: Tax) =>
  typeof name === 'string' && typeof percent === 'number' && percent >= 0 && percent <= 100;

/** The first tax is the one a new price starts with. */
export const STARTING_TAXES: readonly Tax[] = [{ name: 'Sales tax', percent: 6.625 }];
