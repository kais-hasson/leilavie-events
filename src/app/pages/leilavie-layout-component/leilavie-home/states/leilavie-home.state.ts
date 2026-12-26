import { Injectable, computed, inject } from '@angular/core';
import { SiteState } from '../../../../state/site.state';

@Injectable()
export class LeilavieHomeState {
  private readonly site = inject(SiteState);
  /** The photos of the slider. */
  readonly images = computed(() => this.site.sliderSlots().map((slot) => this.site.photo(slot)));
}
