import { signal } from '@angular/core';
import { email, form, required } from '@angular/forms/signals';

export function forgotPasswordForm(submit: (email: string) => Promise<void>) {
  const model = signal({ email: '' });
  return form(
    model,
    (path) => {
      required(path.email);
      email(path.email);
    },
    { submission: { action: async () => submit(model().email) } },
  );
}
