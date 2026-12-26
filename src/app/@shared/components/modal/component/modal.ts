import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';

/** A dialog that is open for as long as it is on the page. */
@Component({
  imports: [LineIcon],
  selector: 'app-modal',
  styleUrl: './modal.scss',
  templateUrl: './modal.html',
})
export class Modal {
  readonly site = inject(SiteState);
  readonly heading = input.required<string>();
  /** A panel along the right edge, instead of a box in the middle. */
  readonly side = input(false, { transform: booleanAttribute });
  /** More room, for photos. */
  readonly wide = input(false, { transform: booleanAttribute });
  /** The user wants it closed: the close button, Escape, or a press outside a side panel. */
  readonly closed = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const dialog = this.dialog().nativeElement;
      dialog.showModal();
      // Closing gives the focus back to where it was.
      destroyRef.onDestroy(() => dialog.close());
    });
  }

  cancel(event: Event): void {
    // Closing a file picker also sends "cancel".
    if (event.target === this.dialog().nativeElement) {
      event.preventDefault();
      this.closed.emit();
    }
  }

  /** Forms stay open, so a stray press loses nothing. */
  outside(event: MouseEvent): void {
    const dialog = this.dialog().nativeElement;
    if (this.side() && event.clientX < dialog.getBoundingClientRect().left) {
      this.closed.emit();
    }
  }
}
