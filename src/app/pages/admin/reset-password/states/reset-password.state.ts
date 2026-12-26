import { Injectable, signal } from '@angular/core';

@Injectable()
export class ResetPasswordState {
  readonly done = signal(false);
  readonly error = signal('');
}
