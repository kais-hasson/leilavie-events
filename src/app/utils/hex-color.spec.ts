import { hexColor } from './hex-color';

describe('hexColor', () => {
  it('reads long and short codes, with # and without', () => {
    expect(hexColor('#6B5282')).toBe('#6b5282');
    expect(hexColor(' 6b5282 ')).toBe('#6b5282');
    expect(hexColor('#aBc')).toBe('#aabbcc');
  });

  it('refuses what is not a color', () => {
    for (const text of ['', '#', '#kjl434', '#12345', '#1234567', 'red']) {
      expect(hexColor(text)).toBeUndefined();
    }
  });
});
