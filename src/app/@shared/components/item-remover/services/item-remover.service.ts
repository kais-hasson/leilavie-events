import { Injectable, inject } from '@angular/core';
import { forkJoin, switchMap } from 'rxjs';
import { CatalogKind } from '../../../../models/models';
import { CatalogService } from '../../../../services/catalog.service';
import { SiteState } from '../../../../state/site.state';

@Injectable()
export class ItemRemoverService {
  private readonly catalog = inject(CatalogService);
  private readonly site = inject(SiteState);

  remove(kind: CatalogKind, id: string) {
    return this.catalog
      .remove(kind, id)
      .pipe(switchMap(() => forkJoin([this.site.loadItems(kind), this.site.loadPhotos()])));
  }
}
