import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URLS } from '../config/urls';
import { CatalogItem, CatalogKind } from '../models/models';

export type CatalogValue = Pick<CatalogItem, 'title' | 'description'>;

/** Services and offers. */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);

  getAll(kind: CatalogKind) {
    return this.http.get<CatalogItem[]>(API_URLS.catalog.all(kind));
  }

  create(kind: CatalogKind, value: CatalogValue) {
    return this.http.post<CatalogItem>(API_URLS.catalog.all(kind), value);
  }

  update(kind: CatalogKind, id: string, value: CatalogValue) {
    return this.http.patch<CatalogItem>(API_URLS.catalog.one(kind, id), value);
  }

  remove(kind: CatalogKind, id: string) {
    return this.http.delete<void>(API_URLS.catalog.one(kind, id));
  }
}
