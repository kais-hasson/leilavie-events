import { Directive, ElementRef, OnDestroy, inject } from '@angular/core';

const TRIES = 3;

/** Asks again for a photo that failed to load, instead of leaving a broken picture. */
@Directive({
  selector: 'img[appPhotoRetry]',
  host: { '(error)': 'again()', '(load)': 'tries = 0' },
})
export class PhotoRetryDirective implements OnDestroy {
  private readonly image = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
  private timer?: ReturnType<typeof setTimeout>;
  tries = 0;

  again(): void {
    const failed = this.image.src;
    if (this.tries < TRIES) {
      this.tries++;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        // Another photo may have taken its place.
        if (this.image.src === failed) {
          this.image.src = failed;
        }
      }, 1500 * this.tries);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
