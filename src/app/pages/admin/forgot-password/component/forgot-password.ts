import { ForgotPasswordService } from '../services/forgot-password.service';
import { FORGOT_PASSWORD_URLS } from '../drivers/forgot-password.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { SiteState } from '../../../../state/site.state';
import { AuthShell } from '../../auth-shell/component/auth-shell';
import { forgotPasswordForm } from '../forms/forgot-password.form';
import { ForgotPasswordState } from '../states/forgot-password.state';

@Component({
  imports: [FormRoot, FormField, RouterLink, AuthShell],
  providers: [ForgotPasswordService, ForgotPasswordState],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.scss',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  readonly urls = FORGOT_PASSWORD_URLS;

  private readonly api = inject(ForgotPasswordService);
  readonly site = inject(SiteState);
  readonly state = inject(ForgotPasswordState);
  readonly form = forgotPasswordForm((email) => this.send(email));

  private async send(email: string): Promise<void> {
    this.state.error.set('');
    try {
      await firstValueFrom(this.api.send(email));
      this.state.sent.set(true);
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
    }
  }
}
