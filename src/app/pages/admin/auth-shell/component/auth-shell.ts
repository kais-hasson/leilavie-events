import { AUTH_SHELL_URLS } from '../drivers/auth-shell.urls';
import { SiteState } from '../../../../state/site.state';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsButton } from '../../../../@shared/components/settings-button/component/settings-button';

@Component({
  imports: [RouterLink, SettingsButton],
  selector: 'app-auth-shell',
  styleUrl: './auth-shell.scss',
  templateUrl: './auth-shell.html',
})
export class AuthShell {
  readonly urls = AUTH_SHELL_URLS;

  readonly site = inject(SiteState);

  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
}
