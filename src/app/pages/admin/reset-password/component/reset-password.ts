import { ResetPasswordService } from '../services/reset-password.service';
import { RESET_PASSWORD_URLS } from '../drivers/reset-password.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { SiteState } from '../../../../state/site.state';
import { AuthShell } from '../../auth-shell/component/auth-shell';
import { resetPasswordForm } from '../forms/reset-password.form';
import { ResetPasswordState } from '../states/reset-password.state';

@Component({
  imports: [FormRoot, FormField, RouterLink, AuthShell],
  providers: [ResetPasswordService, ResetPasswordState],
  selector: 'app-reset-password',
  styleUrl: './reset-password.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  readonly urls = RESET_PASSWORD_URLS;

  private readonly api = inject(ResetPasswordService);
  readonly site = inject(SiteState);
  readonly state = inject(ResetPasswordState);
  readonly token = inject(ActivatedRoute).snapshot.queryParamMap.get('token') ?? '';
  readonly form = resetPasswordForm((password) => this.save(password));

  constructor() {
    if (!this.token) {
      this.state.error.set(this.site.text('reset.invalid'));
    }
  }

  private async save(password: string): Promise<void> {
    this.state.error.set('');
    try {
      await firstValueFrom(this.api.reset(this.token, password));
      this.state.done.set(true);
    } catch (error) {
      this.state.error.set(
        this.site.errorText(error as HttpErrorResponse, { 400: 'reset.invalid' }),
      );
    }
  }
}
