import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteState } from '../../../../state/site.state';
import { SettingsButton } from '../../settings-button/component/settings-button';
import { TOP_BAR_URLS } from '../drivers/top-bar.urls';

/** The header of the signed-in pages, in the style of the site's header. */
@Component({
  imports: [RouterLink, SettingsButton],
  selector: 'app-top-bar',
  styleUrl: './top-bar.scss',
  templateUrl: './top-bar.html',
})
export class TopBar {
  readonly urls = TOP_BAR_URLS;
  readonly site = inject(SiteState);
}
