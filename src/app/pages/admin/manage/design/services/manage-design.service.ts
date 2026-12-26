import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SiteState } from '../../../../../state/site.state';
import { switchMap } from 'rxjs';
import { MANAGE_DESIGN_URLS } from '../drivers/manage-design.urls';

@Injectable()
export class ManageDesignService {
  private readonly http = inject(HttpClient);
  private readonly site = inject(SiteState);

  /** Saves, then reloads so the whole site shows the change. */
  save(entries: Record<string, string>) {
    return this.http
      .put<void>(MANAGE_DESIGN_URLS.api.content, { entries })
      .pipe(switchMap(() => this.site.loadTexts()));
  }
}
