import { signal } from '@angular/core';
import { form, maxLength } from '@angular/forms/signals';

export function bookingForm(submit: (note: string) => Promise<void>) {
  const model = signal({ note: '' });
  return form(model, (path) => maxLength(path.note, 500), {
    submission: {
      action: async () => {
        await submit(model().note);
        model.set({ note: '' });
      },
    },
  });
}
