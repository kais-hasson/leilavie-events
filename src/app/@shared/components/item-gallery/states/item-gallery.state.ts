import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { CatalogKind } from '../../../../models/models';
import { SiteState } from '../../../../state/site.state';

/** Which photo of which service or offer is on screen. */
@Injectable()
export class ItemGalleryState {
  private readonly site = inject(SiteState);
  readonly target = signal<{ kind: CatalogKind; id: string } | null>(null);
  readonly item = computed(() => {
    const target = this.target();
    return target ? this.site.catalog(target.kind).find(({ id }) => id === target.id) : undefined;
  });
  readonly slots = computed(() => {
    const target = this.target();
    return target ? this.site.itemSlots(target.id) : [];
  });
  /** Stays on the same photo when others come or go, or moves to the one in its place. */
  readonly slot = linkedSignal<string[], string>({
    source: this.slots,
    computation: (slots, previous) => {
      if (previous && slots.includes(previous.value)) {
        return previous.value;
      }
      const place = previous ? previous.source.indexOf(previous.value) : 0;
      return slots[Math.min(Math.max(place, 0), slots.length - 1)] ?? '';
    },
  });
  readonly index = computed(() => this.slots().indexOf(this.slot()));

  readonly busy = signal(false);
  readonly confirming = signal(false);
  readonly error = signal('');

  show(slot: string): void {
    this.confirming.set(false);
    this.error.set('');
    this.slot.set(slot);
  }

  move(by: 1 | -1): void {
    const slots = this.slots();
    if (slots.length > 1) {
      this.show(slots[(this.index() + by + slots.length) % slots.length]);
    }
  }
}
