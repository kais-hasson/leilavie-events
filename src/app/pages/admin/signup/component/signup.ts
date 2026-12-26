import { SignupService } from '../services/signup.service';
import { SIGNUP_URLS } from '../drivers/signup.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { SignupRequest } from '../../../../models/models';
import { SiteState } from '../../../../state/site.state';
import { safeReturnUrl } from '../../../../utils/return-url';
import { AuthShell } from '../../auth-shell/component/auth-shell';
import { signupForm } from '../forms/signup.form';
import { SignupState } from '../states/signup.state';

@Component({
  imports: [FormRoot, FormField, RouterLink, AuthShell],
  providers: [SignupService, SignupState],
  selector: 'app-signup',
  styleUrl: './signup.scss',
  templateUrl: './signup.html',
})
export class Signup {
  readonly urls = SIGNUP_URLS;

  private readonly api = inject(SignupService);
  private readonly router = inject(Router);
  private readonly returnUrl = safeReturnUrl(
    inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl'),
  );
  readonly site = inject(SiteState);
  readonly state = inject(SignupState);
  readonly form = signupForm((value) => this.signup(value));

  private async signup(value: SignupRequest): Promise<void> {
    this.state.error.set('');
    try {
      await firstValueFrom(this.api.signup(value));
      await this.router.navigateByUrl(this.returnUrl);
    } catch (error) {
      this.state.error.set(
        this.site.errorText(error as HttpErrorResponse, { 409: 'error.email-taken' }),
      );
    }
  }
}
