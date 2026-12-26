import { ACCOUNT_LINKS_URLS } from '../drivers/account-links.urls';
import { SiteState } from '../../../../state/site.state';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthState } from '../../../../state/auth.state';
import { SettingsState } from '../../../../state/settings.state';
import { LineIcon } from '../../line-icon/component/line-icon';

@Component({
  imports: [LineIcon, RouterLink],
  selector: 'app-account-links',
  styleUrl: './account-links.scss',
  templateUrl: './account-links.html',
})
export class AccountLinks {
  readonly urls = ACCOUNT_LINKS_URLS;

  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);

  private readonly settings = inject(SettingsState);

  /** The links are in the settings panel. */
  close(): void {
    this.settings.panelOpen.set(false);
  }

  signOut(): void {
    // A full reload drops everything loaded for this user.
    this.auth.logout().subscribe(() => location.assign('/'));
  }
}
