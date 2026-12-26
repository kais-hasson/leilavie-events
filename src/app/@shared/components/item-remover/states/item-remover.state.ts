import { Injectable, signal } from '@angular/core';

@Injectable()
export class ItemRemoverState {
  readonly busy = signal(false);
  readonly error = signal('');
}
