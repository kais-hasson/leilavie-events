import { Component, computed, inject, input, output } from '@angular/core';
import { LOOKS, LookId, LookKind } from '../../../../config/looks';
import { SiteState } from '../../../../state/site.state';

/** The options of one part of the look, each with a small drawing. */
@Component({
  selector: 'app-look-picker',
  styleUrl: './look-picker.scss',
  templateUrl: './look-picker.html',
})
export class LookPicker {
  readonly site = inject(SiteState);
  readonly kind = input.required<LookKind>();
  readonly value = input.required<LookId>();
  readonly disabled = input(false);
  readonly picked = output<LookId>();
  readonly options = computed(() => LOOKS[this.kind()].options);
}
