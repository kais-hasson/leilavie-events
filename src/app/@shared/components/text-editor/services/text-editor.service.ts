import { Injectable, inject } from '@angular/core';
import { switchMap } from 'rxjs';
import { ContentService } from '../../../../services/content.service';
import { SiteState } from '../../../../state/site.state';

@Injectable()
export class TextEditorService {
  private readonly content = inject(ContentService);
  private readonly site = inject(SiteState);

  /** Saves, then reloads so the whole site shows the change. */
  save(entries: Record<string, string>) {
    return this.content.save(entries).pipe(switchMap(() => this.site.loadTexts()));
  }
}
