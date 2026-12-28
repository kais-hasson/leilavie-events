import { linkAddress } from './link-address';

describe('linkAddress', () => {
  it.each([
    ['hello@example.com', 'mailto:hello@example.com'],
    ['+1 (202) 555-0100', 'tel:+12025550100'],
    ['www.instagram.com/name?x=1', 'https://www.instagram.com/name?x=1'],
    [' https://wa.me/message/ABC ', 'https://wa.me/message/ABC'],
  ])('turns %s into a link', (typed, link) => expect(linkAddress(typed)).toBe(link));

  it.each(['', '#', '@name', 'hello', 'javascript:alert(1)'])('refuses "%s"', (typed) =>
    expect(linkAddress(typed)).toBeNull(),
  );
});
