import { Component, inject } from '@angular/core';
import { AccountLinks } from '../../../../@shared/components/account-links/component/account-links';
import { Modal } from '../../../../@shared/components/modal/component/modal';
import { TextKey } from '../../../../config/content';
import { ThemeOption } from '../../../../config/themes';
import { SectionNavigation } from '../../../../services/section-navigation.service';
import { ThemeService } from '../../../../services/theme.service';
import { NavigationMode, SettingsState, layout } from '../../../../state/settings.state';
import { SiteState } from '../../../../state/site.state';
import { ThemeState } from '../../../../state/theme.state';

/** The settings panel. It is on every page (see app.html). */
@Component({
  imports: [AccountLinks, Modal],
  selector: 'app-settings',
  styleUrl: './settings.scss',
  templateUrl: './settings.html',
})
export class Settings {
  private readonly settings = inject(SettingsState);
  private readonly theme = inject(ThemeService);
  private readonly navigation = inject(SectionNavigation);
  readonly site = inject(SiteState);
  readonly navigationMode = this.settings.navigationMode;
  readonly layout = this.settings.layout;
  readonly corners = this.settings.corners;
  readonly themes = inject(ThemeState);

  close(): void {
    this.settings.panelOpen.set(false);
  }

  themeName(option: ThemeOption): string {
    return option.name ?? this.site.text(`theme.${option.id}` as TextKey);
  }

  setTheme(id: string): void {
    this.theme.setTheme(id);
  }

  setCorners(corners: 'rounded' | 'square'): void {
    this.settings.setCorners(corners);
  }

  setLayout(name: layout): void {
    this.settings.setLayout(name);
    void this.navigation.refresh();
  }

  setNavigationMode(mode: NavigationMode): void {
    this.settings.setNavigationMode(mode);
    void this.navigation.refresh();
  }
}
