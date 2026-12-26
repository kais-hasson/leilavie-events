import { signal } from '@angular/core';
import { email, form, required } from '@angular/forms/signals';
import { LoginRequest } from '../../../../models/models';

export function loginForm(submit: (value: LoginRequest) => Promise<void>) {
  const model = signal<LoginRequest>({ email: '', password: '' });
  return form(
    model,
    (path) => {
      required(path.email);
      email(path.email);
      required(path.password);
    },
    { submission: { action: async () => submit(model()) } },
  );
}
