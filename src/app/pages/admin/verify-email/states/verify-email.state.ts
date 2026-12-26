import { Injectable, signal } from '@angular/core';

@Injectable()
export class VerifyEmailState {
  readonly status = signal<'checking' | 'done' | 'failed'>('checking');
  readonly error = signal('');
}
