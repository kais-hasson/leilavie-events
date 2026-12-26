import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { AuthState } from '../../../../state/auth.state';
import { tap } from 'rxjs';
import { RESET_PASSWORD_URLS } from '../drivers/reset-password.urls';

@Injectable()
export class ResetPasswordService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthState);

  reset(token: string, password: string) {
    return this.http
      .post<void>(RESET_PASSWORD_URLS.api.resetPassword, { token, password })
      .pipe(tap(() => this.auth.setUser(null)));
  }
}
