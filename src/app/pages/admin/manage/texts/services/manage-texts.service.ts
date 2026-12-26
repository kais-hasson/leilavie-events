import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SiteState } from '../../../../../state/site.state';
import { switchMap } from 'rxjs';
import { MANAGE_TEXTS_URLS } from '../drivers/manage-texts.urls';

@Injectable()
export class ManageTextsService {
  private readonly http = inject(HttpClient);
  private readonly site = inject(SiteState);

  /** Saves, then reloads so the whole site shows the change. */
  save(entries: Record<string, string>) {
    return this.http
      .put<void>(MANAGE_TEXTS_URLS.api.content, { entries })
      .pipe(switchMap(() => this.site.loadTexts()));
  }
}
