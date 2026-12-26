import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { VERIFY_EMAIL_URLS } from '../drivers/verify-email.urls';

@Injectable()
export class VerifyEmailService {
  private readonly http = inject(HttpClient);

  verify(token: string) {
    return this.http.post<void>(VERIFY_EMAIL_URLS.api.verifyEmail, { token });
  }
}
