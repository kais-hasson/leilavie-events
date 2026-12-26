import { signal } from '@angular/core';
import { email, form, maxLength, minLength, required } from '@angular/forms/signals';
import { SignupRequest } from '../../../../models/models';
import { contactRules } from '../../../../utils/contact-rules';

export function signupForm(submit: (value: SignupRequest) => Promise<void>) {
  const model = signal<SignupRequest>({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
  });
  return form(
    model,
    (path) => {
      required(path.name);
      maxLength(path.name, 100);
      required(path.email);
      email(path.email);
      contactRules(path);
      required(path.password);
      minLength(path.password, 8);
      maxLength(path.password, 128);
    },
    { submission: { action: async () => submit(model()) } },
  );
}
