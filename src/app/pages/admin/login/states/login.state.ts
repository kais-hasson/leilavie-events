import { Injectable, signal } from '@angular/core';

@Injectable()
export class LoginState {
  readonly error = signal('');
}
