import { signal } from '@angular/core';
import { form, required, validate } from '@angular/forms/signals';
import { BookingDetails, NOTE_MAX, writeNote } from '../../../../utils/booking-note';

const EMPTY: BookingDetails = { services: [], location: '', guests: null, note: '' };
const MAX_GUESTS = 10_000;

/** `submit` tells whether the request was sent; if not, everything stays filled in. */
export function bookingForm(submit: (note: string) => Promise<boolean>) {
  const model = signal(EMPTY);
  return form(
    model,
    (path) => {
      validate(path.services, ({ value }) => (value().length ? undefined : { kind: 'required' }));
      required(path.location);
      validate(path.location, ({ value }) => (value().trim() ? undefined : { kind: 'required' }));
      validate(path.guests, ({ value }) => {
        const guests = value();
        return guests && Number.isInteger(guests) && guests > 0 && guests <= MAX_GUESTS
          ? undefined
          : { kind: 'guests' };
      });
      validate(path.note, ({ valueOf }) =>
        writeNote(valueOf(path)).length <= NOTE_MAX ? undefined : { kind: 'too-long' },
      );
    },
    {
      submission: {
        action: async (tree) => {
          if (await submit(writeNote(model()))) {
            tree().reset(EMPTY);
          }
        },
      },
    },
  );
}
