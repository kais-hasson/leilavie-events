import { Directive, output } from '@angular/core';

/** Tells when a finger moves sideways over the element; up and down still scrolls the page. */
@Directive({
  selector: '[appSwipe]',
  host: {
    '[style.touch-action]': '"pan-y pinch-zoom"',
    '(touchstart)': 'start($event)',
    '(touchend)': 'end($event)',
  },
})
export class SwipeDirective {
  /** 1 for the next one (to the left), -1 for the previous one. */
  readonly appSwipe = output<1 | -1>();
  private from: Touch | null = null;

  start({ touches }: TouchEvent): void {
    // Two fingers are zooming.
    this.from = touches.length === 1 ? touches[0] : null;
  }

  end({ changedTouches }: TouchEvent): void {
    if (!this.from) {
      return;
    }
    const x = changedTouches[0].clientX - this.from.clientX;
    const y = changedTouches[0].clientY - this.from.clientY;
    this.from = null;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) {
      this.appSwipe.emit(x < 0 ? 1 : -1);
    }
  }
}
