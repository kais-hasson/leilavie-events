import { WritableSignal } from '@angular/core';
import { applyEach, form, maxLength } from '@angular/forms/signals';
import { TextKey } from '../../../../config/content';

export interface TextEditorModel {
  /** `long` texts get several lines. */
  fields: { key: TextKey; label: string; value: string; long: boolean }[];
}

export function textEditorForm(
  model: WritableSignal<TextEditorModel>,
  submit: () => Promise<void>,
) {
  return form(model, (path) => applyEach(path.fields, (field) => maxLength(field.value, 2000)), {
    submission: { action: submit },
  });
}
