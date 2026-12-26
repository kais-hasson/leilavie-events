import { Component, inject } from '@angular/core';
import { SettingsState } from '../../../state/settings.state';
import { PublicLayout } from '../public-layout/component/public-layout';
import { LeilavieLayout } from '../leilavie-layout/component/leilavie-layout';

@Component({
  imports: [LeilavieLayout, PublicLayout],
  selector: 'app-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {
  private readonly settingsService = inject(SettingsState);
  readonly layout = this.settingsService.layout;
}
