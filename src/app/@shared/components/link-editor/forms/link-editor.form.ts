import { WritableSignal } from '@angular/core';
import { applyEach, form, maxLength, validate } from '@angular/forms/signals';
import { ContactLink, MAX_ADDRESS } from '../../../../config/contact-links';
import { linkAddress } from '../../../../utils/link-address';

export interface LinkEditorModel {
  links: ContactLink[];
}

export function linkEditorForm(
  model: WritableSignal<LinkEditorModel>,
  submit: () => Promise<void>,
) {
  return form(
    model,
    (path) =>
      applyEach(path.links, (link) => {
        maxLength(link.address, MAX_ADDRESS);
        validate(link.address, ({ value }) =>
          value().trim() && !linkAddress(value()) ? { kind: 'address' } : undefined,
        );
      }),
    { submission: { action: submit } },
  );
}
