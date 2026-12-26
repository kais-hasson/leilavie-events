import { WritableSignal } from '@angular/core';
import { form, max, min, validate } from '@angular/forms/signals';

/** In dollars; an empty field counts as 0. */
export interface PriceModel {
  price: number | null;
  tax: number | null;
  spent: number | null;
  attended: boolean;
}

export function priceForm(model: WritableSignal<PriceModel>, submit: () => Promise<void>) {
  return form(
    model,
    (path) => {
      for (const amount of [path.price, path.tax, path.spent]) {
        min(amount, 0);
        max(amount, 1_000_000);
      }
      validate(path.tax, ({ value, valueOf }) =>
        (value() ?? 0) > (valueOf(path.price) ?? 0) ? { kind: 'tax-above-price' } : undefined,
      );
    },
    { submission: { action: submit } },
  );
}
