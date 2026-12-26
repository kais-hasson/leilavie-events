import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SignupRequest, User } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';
import { tap } from 'rxjs';
import { SIGNUP_URLS } from '../drivers/signup.urls';

@Injectable()
export class SignupService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthState);

  signup(request: SignupRequest) {
    return this.http
      .post<User>(SIGNUP_URLS.api.signup, request)
      .pipe(tap((user) => this.auth.setUser(user)));
  }
}
