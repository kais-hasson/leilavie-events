import { signal } from '@angular/core';
import { form, maxLength, minLength, required } from '@angular/forms/signals';

export function resetPasswordForm(submit: (password: string) => Promise<void>) {
  const model = signal({ password: '' });
  return form(
    model,
    (path) => {
      required(path.password);
      minLength(path.password, 8);
      maxLength(path.password, 128);
    },
    { submission: { action: async () => submit(model().password) } },
  );
}
