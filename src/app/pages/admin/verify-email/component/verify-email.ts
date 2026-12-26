import { VerifyEmailService } from '../services/verify-email.service';
import { VERIFY_EMAIL_URLS } from '../drivers/verify-email.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthState } from '../../../../state/auth.state';
import { SiteState } from '../../../../state/site.state';
import { AuthShell } from '../../auth-shell/component/auth-shell';
import { VerifyEmailState } from '../states/verify-email.state';

@Component({
  imports: [RouterLink, AuthShell],
  providers: [VerifyEmailService, VerifyEmailState],
  selector: 'app-verify-email',
  styleUrl: './verify-email.scss',
  templateUrl: './verify-email.html',
})
export class VerifyEmail {
  readonly urls = VERIFY_EMAIL_URLS;

  readonly site = inject(SiteState);
  readonly state = inject(VerifyEmailState);

  constructor() {
    const auth = inject(AuthState);
    const api = inject(VerifyEmailService);
    const token = inject(ActivatedRoute).snapshot.queryParamMap.get('token');
    if (!token) {
      this.fail(new HttpErrorResponse({ status: 400 }));
      return;
    }
    api.verify(token).subscribe({
      next: () => {
        this.state.status.set('done');
        auth.refresh().subscribe({ error: () => undefined });
      },
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private fail(error: HttpErrorResponse): void {
    this.state.status.set('failed');
    this.state.error.set(this.site.errorText(error, { 400: 'reset.invalid' }));
  }
}
