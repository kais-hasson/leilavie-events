import { Component, inject } from '@angular/core';
import { PreferencesService } from '../../../../services/preferences.service';
import { SiteState } from '../../../../state/site.state';

/** Accept or decline, on the banner and on the cookie policy. */
@Component({
  selector: 'app-cookie-buttons',
  styleUrl: './cookie-buttons.scss',
  templateUrl: './cookie-buttons.html',
})
export class CookieButtons {
  readonly site = inject(SiteState);
  readonly preferences = inject(PreferencesService);
}
