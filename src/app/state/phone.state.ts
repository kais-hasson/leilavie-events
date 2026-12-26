import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';

/** Whether the screen is as narrow as a phone's. False on the server. */
@Injectable({ providedIn: 'root' })
export class PhoneState {
  private readonly phone = signal(false);
  readonly isPhone = this.phone.asReadonly();

  constructor() {
    const query = inject(DOCUMENT).defaultView?.matchMedia?.('(max-width: 639px)');
    if (query) {
      const update = () => this.phone.set(query.matches);
      update();
      query.addEventListener('change', update);
      inject(DestroyRef).onDestroy(() => query.removeEventListener('change', update));
    }
  }
}
