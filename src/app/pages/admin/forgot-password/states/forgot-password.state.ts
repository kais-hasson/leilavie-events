import { Injectable, signal } from '@angular/core';

@Injectable()
export class ForgotPasswordState {
  readonly sent = signal(false);
  readonly error = signal('');
}
