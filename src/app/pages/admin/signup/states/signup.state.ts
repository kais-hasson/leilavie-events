import { Injectable, signal } from '@angular/core';

@Injectable()
export class SignupState {
  readonly error = signal('');
}
