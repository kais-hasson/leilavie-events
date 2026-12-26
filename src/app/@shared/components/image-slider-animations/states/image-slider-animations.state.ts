import { Injectable, signal } from '@angular/core';

/** What the four cards of one slider show. */
@Injectable()
export class ImageSliderState {
  readonly slot0Image = signal('');
  readonly slot1Image = signal('');
  readonly slot2Image = signal('');
  readonly slot3Image = signal('');
  readonly isAnimating = signal(false);
}
