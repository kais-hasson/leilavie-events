import { WritableSignal } from '@angular/core';
import { applyEach, form, max, maxLength, min, validate } from '@angular/forms/signals';

export interface TaxEditorModel {
  taxes: { name: string; percent: number | null }[];
}

export function taxEditorForm(model: WritableSignal<TaxEditorModel>, submit: () => Promise<void>) {
  return form(
    model,
    (path) =>
      applyEach(path.taxes, (tax) => {
        maxLength(tax.name, 40);
        min(tax.percent, 0);
        max(tax.percent, 100);
        // A line left empty is not saved.
        validate(tax, ({ value }) =>
          !value().name.trim() === (value().percent === null) ? undefined : { kind: 'incomplete' },
        );
      }),
    { submission: { action: submit } },
  );
}
