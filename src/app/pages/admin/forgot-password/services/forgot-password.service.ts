import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { FORGOT_PASSWORD_URLS } from '../drivers/forgot-password.urls';

@Injectable()
export class ForgotPasswordService {
  private readonly http = inject(HttpClient);

  send(email: string) {
    return this.http.post<void>(FORGOT_PASSWORD_URLS.api.forgotPassword, { email });
  }
}
