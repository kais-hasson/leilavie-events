import { Component, booleanAttribute, inject, input, model } from '@angular/core';
import { SiteState } from '../../../../state/site.state';
import { MONTHS } from '../../../../utils/dates';

/** Chooses a year and a month; empty means all of them. */
@Component({
  selector: 'app-period-picker',
  styleUrl: './period-picker.scss',
  templateUrl: './period-picker.html',
  host: { class: 'flex flex-wrap gap-3' },
})
export class PeriodPicker {
  readonly site = inject(SiteState);
  readonly months = MONTHS;
  readonly years = input.required<string[]>();
  readonly yearOnly = input(false, { transform: booleanAttribute });
  readonly year = model.required<string>();
  readonly month = model('');
}
