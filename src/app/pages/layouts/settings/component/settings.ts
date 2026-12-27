import { Component, inject } from '@angular/core';
import { AccountLinks } from '../../../../@shared/components/account-links/component/account-links';
import { LookPicker } from '../../../../@shared/components/look-picker/component/look-picker';
import { Modal } from '../../../../@shared/components/modal/component/modal';
import { TextKey } from '../../../../config/content';
import { LOOKS, LOOK_KINDS } from '../../../../config/looks';
import { ThemeOption } from '../../../../config/themes';
import { ThemeService } from '../../../../services/theme.service';
import { SettingsState } from '../../../../state/settings.state';
import { SiteState } from '../../../../state/site.state';
import { ThemeState } from '../../../../state/theme.state';

/** The settings panel. It is on every page (see app.html). */
@Component({
  imports: [AccountLinks, LookPicker, Modal],
  selector: 'app-settings',
  styleUrl: './settings.scss',
  templateUrl: './settings.html',
})
export class Settings {
  readonly settings = inject(SettingsState);
  private readonly theme = inject(ThemeService);
  readonly site = inject(SiteState);
  readonly looks = LOOKS;
  readonly kinds = LOOK_KINDS;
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
}
