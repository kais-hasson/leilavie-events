import { Component, ElementRef, booleanAttribute, inject, input, signal } from '@angular/core';
import { IconName } from '../../../../config/icons';
import { LineIcon } from '../../line-icon/component/line-icon';

/** A menu that opens under a button; it takes the width of the nearest `relative` element. */
@Component({
  imports: [LineIcon],
  selector: 'app-menu-dropdown',
  styleUrl: './menu-dropdown.scss',
  templateUrl: './menu-dropdown.html',
  host: { '(document:click)': 'leave($event)', '(document:keydown.escape)': 'open.set(false)' },
})
export class MenuDropdown {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly label = input.required<string>();
  /** Small text above the label. */
  readonly caption = input('');
  readonly icon = input<IconName>('bars-3');
  /** Only the icon, for a header. */
  readonly compact = input(false, { transform: booleanAttribute });
  readonly open = signal(false);

  leave(event: Event): void {
    // composedPath still holds what the click removed from the page.
    if (this.open() && !event.composedPath().includes(this.host)) {
      this.open.set(false);
    }
  }
}
