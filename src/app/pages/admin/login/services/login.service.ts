import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { LoginRequest, User } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';
import { tap } from 'rxjs';
import { LOGIN_URLS } from '../drivers/login.urls';

@Injectable()
export class LoginService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthState);

  login(request: LoginRequest) {
    return this.http
      .post<User>(LOGIN_URLS.api.login, request)
      .pipe(tap((user) => this.auth.setUser(user)));
  }
}
