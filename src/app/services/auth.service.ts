import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URLS } from '../config/urls';
import { User } from '../models/models';

/** The session, which every page shares. Sign-in and sign-up live with their pages. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  logout() {
    return this.http.post<void>(API_URLS.auth.logout, null);
  }

  me() {
    return this.http.get<User>(API_URLS.auth.me);
  }
}
