import { Injectable, computed, signal } from '@angular/core';
import { DESIGN_KEYS, ThemeOption, themeOptions } from '../config/themes';

/** The themes and the chosen one; ThemeService applies and remembers it. */
@Injectable({ providedIn: 'root' })
export class ThemeState {
  /** The design texts of the site. */
  readonly design = signal<Record<string, string>>({});
  /** The theme this visitor chose, if any. */
  readonly chosen = signal('');
  readonly options = computed(() => themeOptions(this.design()));
  /** What visitors see until they choose. */
  readonly initial = computed(
    () => this.find(this.design()[DESIGN_KEYS.default]) ?? this.options()[0],
  );
  readonly current = computed(() => this.find(this.chosen()) ?? this.initial());

  private find(id?: string): ThemeOption | undefined {
    return this.options().find((option) => option.id === id);
  }
}
