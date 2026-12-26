import { Injectable, signal } from '@angular/core';

@Injectable()
export class AccountState {
  readonly resent = signal(false);
  readonly saved = signal(false);
  readonly error = signal('');
}
