import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URLS } from '../config/urls';

/** The texts and design values changed by an admin. */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<Record<string, string>>(API_URLS.content);
  }

  /** An empty value restores the built-in one. */
  save(entries: Record<string, string>) {
    return this.http.put<void>(API_URLS.content, { entries });
  }
}
