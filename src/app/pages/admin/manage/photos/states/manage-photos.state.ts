import { Injectable, computed, inject } from '@angular/core';
import { PHOTOS } from '../../../../../config/content';
import { SiteState } from '../../../../../state/site.state';

@Injectable()
export class ManagePhotosState {
  private readonly site = inject(SiteState);
  /** Fixed places, then one per added service and offer. */
  readonly slots = computed(() => [
    ...PHOTOS.map(({ slot }) => slot)
      .filter((slot) => !slot.startsWith('hero-'))
      .concat(this.site.sliderSlots())
      .map((slot) => ({ slot, label: this.site.photoLabel(slot) })),
    ...(['services', 'offers'] as const).flatMap((kind) =>
      this.site.catalog(kind).map((item) => ({ slot: `item-${item.id}`, label: item.title })),
    ),
  ]);
}
