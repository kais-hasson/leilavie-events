import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { Contact } from '../../../models/models';
import { contactRules } from '../../../utils/contact-rules';

export function contactForm(start: Contact, submit: (value: Contact) => Promise<void>) {
  const model = signal<Contact>(start);
  return form(model, contactRules, { submission: { action: async () => submit(model()) } });
}
