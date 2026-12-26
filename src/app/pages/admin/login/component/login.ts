import { LoginService } from '../services/login.service';
import { LOGIN_URLS } from '../drivers/login.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { LoginRequest } from '../../../../models/models';
import { SiteState } from '../../../../state/site.state';
import { safeReturnUrl } from '../../../../utils/return-url';
import { AuthShell } from '../../auth-shell/component/auth-shell';
import { loginForm } from '../forms/login.form';
import { LoginState } from '../states/login.state';

@Component({
  imports: [FormRoot, FormField, RouterLink, AuthShell],
  providers: [LoginService, LoginState],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  readonly urls = LOGIN_URLS;

  private readonly api = inject(LoginService);
  private readonly router = inject(Router);
  private readonly returnUrl = safeReturnUrl(
    inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl'),
  );
  readonly site = inject(SiteState);
  readonly state = inject(LoginState);
  readonly form = loginForm((value) => this.login(value));

  private async login(value: LoginRequest): Promise<void> {
    this.state.error.set('');
    try {
      await firstValueFrom(this.api.login(value));
      await this.router.navigateByUrl(this.returnUrl);
    } catch (error) {
      this.state.error.set(
        this.site.errorText(error as HttpErrorResponse, { 401: 'error.wrong-login' }),
      );
    }
  }
}
