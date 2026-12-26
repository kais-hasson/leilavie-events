import { signal } from '@angular/core';
import { email, form, maxLength, minLength, required } from '@angular/forms/signals';
import { SignupRequest } from '../../../../models/models';

export function signupForm(submit: (value: SignupRequest) => Promise<void>) {
  const model = signal<SignupRequest>({ name: '', email: '', password: '' });
  return form(
    model,
    (path) => {
      required(path.name);
      maxLength(path.name, 100);
      required(path.email);
      email(path.email);
      required(path.password);
      minLength(path.password, 8);
      maxLength(path.password, 128);
    },
    { submission: { action: async () => submit(model()) } },
  );
}
