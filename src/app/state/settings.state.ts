import { Injectable, computed, inject, signal } from '@angular/core';
import { LOOKS, LookId, LookKind } from '../config/looks';
import { PreferencesService } from '../services/preferences.service';
import { ThemeState } from './theme.state';

@Injectable({
  providedIn: 'root',
})
export class SettingsState {
  private readonly preferences = inject(PreferencesService);
  private readonly design = inject(ThemeState).design;
  /** What this visitor chose, if anything. */
  private readonly chosen = {
    layout: signal(this.preferences.read(LOOKS.layout.storage)),
    corners: signal(this.preferences.read(LOOKS.corners.storage)),
    navigationMode: signal(this.preferences.read(LOOKS.navigationMode.storage)),
  };

  readonly layout = computed(() => this.current('layout'));
  readonly corners = computed(() => this.current('corners'));
  readonly navigationMode = computed(() => this.current('navigationMode'));
  readonly currentSection = signal<string>('home');
  /** Whether the settings panel is open. */
  readonly panelOpen = signal(false);

  current(kind: LookKind): LookId {
    return this.find(kind, this.chosen[kind]()) ?? this.initial(kind);
  }

  /** What visitors see until they choose. */
  initial(kind: LookKind): LookId {
    return this.find(kind, this.design()[LOOKS[kind].design]) ?? LOOKS[kind].options[0].id;
  }

  choose(kind: LookKind, id: LookId): void {
    this.chosen[kind].set(id);
    this.preferences.write(LOOKS[kind].storage, id);
  }

  setCurrentSection(sectionId: string): void {
    this.currentSection.set(sectionId);
  }

  private find(kind: LookKind, id: string | undefined): LookId | undefined {
    return LOOKS[kind].options.find((option) => option.id === id)?.id;
  }
}
