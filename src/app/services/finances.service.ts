import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URLS } from '../config/urls';
import { Finance, FinanceValue } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FinancesService {
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<Finance[]>(API_URLS.finances.all);
  }

  save(id: string, value: FinanceValue) {
    return this.http.put<void>(API_URLS.finances.one(id), value);
  }

  /** Clears the amounts; the appointment stays. */
  remove(id: string) {
    return this.http.delete<void>(API_URLS.finances.one(id));
  }
}
