import { Directive, inject, input } from '@angular/core';
import { SectionNavigation } from '../../services/section-navigation.service';

/** A link to a part of the site, such as `<a appSectionLink="offers">`. */
@Directive({
  selector: 'a[appSectionLink]',
  host: { '[attr.href]': "'/' + appSectionLink()", '(click)': 'open($event)' },
})
export class SectionLinkDirective {
  private readonly navigation = inject(SectionNavigation);
  readonly appSectionLink = input.required<string>();

  open(event: MouseEvent): void {
    // Ctrl, Shift and the like open a new tab or window as usual.
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      void this.navigation.go(this.appSectionLink());
    }
  }
}
