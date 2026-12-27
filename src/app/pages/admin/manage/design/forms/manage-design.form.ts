import { WritableSignal } from '@angular/core';
import { form, maxLength, pattern, required } from '@angular/forms/signals';
import { SavedTheme } from '../../../../../config/themes';
import { HEX_COLOR } from '../../../../../utils/hex-color';

export function designForm(model: WritableSignal<SavedTheme>, submit: () => Promise<void>) {
  return form(
    model,
    (path) => {
      required(path.name);
      pattern(path.name, /\S/);
      maxLength(path.name, 40);
      for (const color of [path.primary, path.secondary, path.background]) {
        required(color);
        pattern(color, HEX_COLOR);
      }
    },
    { submission: { action: submit } },
  );
}
