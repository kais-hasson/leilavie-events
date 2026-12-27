import { readNote, servicesOf, writeNote } from './booking-note';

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

  it('finds the services, with commas and without', () => {
    const text = 'Services: Cakes, pies, Perfume Bar, Old one\nLocation: x\nPeople: 2';
    expect(servicesOf(text, ['Perfume Bar', 'Cakes, pies', 'Flowers'])).toEqual([
      'Perfume Bar',
      'Cakes, pies',
      'Old one',
    ]);
    expect(servicesOf('A birthday', ['Flowers'])).toEqual([]);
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
