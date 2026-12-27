const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

/** 1,234 */
export const count = (value: number) => format.format(value);
