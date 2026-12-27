import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URLS } from '../config/urls';
import { VisitDay } from '../models/models';
import { today } from '../utils/dates';
import { PreferencesService } from './preferences.service';

@Injectable({ providedIn: 'root' })
export class VisitsService {
  private readonly http = inject(HttpClient);
  private readonly preferences = inject(PreferencesService);

  getAll() {
    return this.http.get<VisitDay[]>(API_URLS.visits);
  }

  /** Counts this opening of the site. Nothing about the visitor is sent. */
  count(): void {
    const first = this.preferences.isFirstVisit(today());
    this.http.post<void>(API_URLS.visits, { first }).subscribe({ error: () => undefined });
  }
}
