import { readNote, writeNote } from './booking-note';

describe('booking note', () => {
  it('reads back what was written', () => {
    const text = writeNote({
      services: ['Perfume Bar', 'Grazing & Sweet Tables'],
      location: ' 12 Main St,\n Newark ',
      guests: 40,
      note: 'Pink flowers\nNo nuts',
    });
    expect(readNote(text)).toEqual({
      services: 'Perfume Bar, Grazing & Sweet Tables',
      location: '12 Main St, Newark',
      guests: '40',
      note: 'Pink flowers\nNo nuts',
    });
  });

  it('keeps an older note as it is', () => {
    expect(readNote('A birthday')).toEqual({
      services: '',
      location: '',
      guests: '',
      note: 'A birthday',
    });
  });
});
