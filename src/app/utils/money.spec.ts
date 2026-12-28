import { taxOf } from './money';

describe('taxOf', () => {
  it.each([
    [10000, 6.625, 663],
    [80000, 6.625, 5300],
    [12345, 0, 0],
    [0, 6.625, 0],
  ])('of %d cents at %d%% is %d cents', (price, percent, tax) =>
    expect(taxOf(price, percent)).toBe(tax),
  );
});
