import { Injectable, signal } from '@angular/core';

@Injectable()
export class PhotoCardState {
  readonly busy = signal(false);
  readonly error = signal('');
}
