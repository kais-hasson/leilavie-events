import { Injectable, computed, inject, signal } from '@angular/core';
import { TEXTS, TextKey } from '../../../../../config/content';
import { SiteState } from '../../../../../state/site.state';
import { TextRow } from '../grids/manage-texts.grid';

const KEYS = Object.keys(TEXTS) as TextKey[];
const sectionOf = (key: TextKey) => key.split('.')[0];

@Injectable()
export class ManageTextsState {
  private readonly site = inject(SiteState);
  readonly error = signal('');
  readonly sections = [...new Set(KEYS.map(sectionOf))];
  /** Empty shows every section. */
  readonly section = signal('');
  readonly rows = computed<TextRow[]>(() =>
    KEYS.filter((key) => !this.section() || sectionOf(key) === this.section()).map((key) => ({
      id: key,
      section: sectionOf(key),
      label: TEXTS[key][0],
      value: this.site.text(key),
    })),
  );
}
