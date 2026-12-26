import { WritableSignal } from '@angular/core';
import { form, maxLength, required } from '@angular/forms/signals';
import { CatalogValue } from '../../../../services/catalog.service';

export function itemForm(model: WritableSignal<CatalogValue>, submit: () => Promise<void>) {
  return form(
    model,
    (path) => {
      required(path.title);
      maxLength(path.title, 120);
      maxLength(path.description, 1000);
    },
    { submission: { action: submit } },
  );
}
