import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { SectionNavigation } from '../../services/section-navigation.service';

/** Put around the sections of the single page: tells which one is in the middle of the screen. */
@Directive({ selector: '[appSectionSpy]' })
export class SectionSpyDirective {
  constructor() {
    const navigation = inject(SectionNavigation);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Opening /about or /appointment directly starts at that section.
      const id = navigation.current();
      if (id && id !== 'home') {
        destroyRef.onDestroy(navigation.startAt(id, host));
      }
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((item) => item.isIntersecting);
          if (entry) {
            navigation.scrolledTo(entry.target.id);
          }
        },
        { rootMargin: '-45% 0px -54% 0px' },
      );
      host.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
