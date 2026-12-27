import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGE_URLS } from '../../../../config/urls';
import { PreferencesService } from '../../../../services/preferences.service';
import { SiteState } from '../../../../state/site.state';
import { CookieButtons } from '../../cookie-buttons/component/cookie-buttons';

/** Asks once whether the site may remember the visitor's preferences. */
@Component({
  imports: [CookieButtons, RouterLink],
  selector: 'app-cookie-banner',
  styleUrl: './cookie-banner.scss',
  templateUrl: './cookie-banner.html',
})
export class CookieBanner {
  readonly urls = PAGE_URLS;
  readonly site = inject(SiteState);
  private readonly preferences = inject(PreferencesService);
  /** Ready-made pages cannot know the choice. */
  private readonly inBrowser = signal(false);
  readonly shown = computed(() => this.inBrowser() && !this.preferences.choice());

  constructor() {
    afterNextRender(() => this.inBrowser.set(true));
  }
}
