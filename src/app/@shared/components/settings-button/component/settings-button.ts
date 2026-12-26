import { Component, inject } from '@angular/core';
import { SettingsState } from '../../../../state/settings.state';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';

/** Opens the settings panel, which also holds the account links. */
@Component({
  imports: [LineIcon],
  selector: 'app-settings-button',
  styleUrl: './settings-button.scss',
  templateUrl: './settings-button.html',
})
export class SettingsButton {
  readonly settings = inject(SettingsState);
  readonly site = inject(SiteState);
}
