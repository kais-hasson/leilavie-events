import { WritableSignal } from '@angular/core';
import { form, maxLength, pattern, required } from '@angular/forms/signals';
import { SavedTheme } from '../../../../../config/themes';

export function designForm(model: WritableSignal<SavedTheme>, submit: () => Promise<void>) {
  return form(
    model,
    (path) => {
      required(path.name);
      pattern(path.name, /\S/);
      maxLength(path.name, 40);
    },
    { submission: { action: submit } },
  );
}
