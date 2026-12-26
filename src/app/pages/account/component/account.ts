import { AccountService } from '../services/account.service';
import { ACCOUNT_URLS } from '../drivers/account.urls';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { DataGrid } from '../../../@shared/components/data-grid/component/data-grid';
import { LineIcon } from '../../../@shared/components/line-icon/component/line-icon';
import { TopBar } from '../../../@shared/components/top-bar/component/top-bar';
import { Contact } from '../../../models/models';
import { AppointmentsState } from '../../../state/appointments.state';
import { AuthState } from '../../../state/auth.state';
import { SiteState } from '../../../state/site.state';
import { contactForm } from '../forms/account.form';
import { myAppointmentColumns } from '../grids/account.grid';
import { AccountState } from '../states/account.state';

@Component({
  imports: [RouterLink, FormField, FormRoot, DataGrid, LineIcon, TopBar],
  providers: [AccountService, AccountState],
  selector: 'app-account',
  styleUrl: './account.scss',
  templateUrl: './account.html',
})
export class Account {
  readonly urls = ACCOUNT_URLS;

  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly state = inject(AccountState);
  readonly appointments = inject(AppointmentsState);
  private readonly api = inject(AccountService);
  readonly form = contactForm(
    { phone: this.auth.user()?.phone ?? '', address: this.auth.user()?.address ?? '' },
    (value) => this.save(value),
  );
  readonly columns = computed(() =>
    myAppointmentColumns(
      (key) => this.site.text(key),
      (id) => this.cancel(id),
    ),
  );

  constructor() {
    this.load();
  }

  resend(): void {
    this.api.resendVerification().subscribe({
      next: () => this.state.resent.set(true),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private async save(contact: Contact): Promise<void> {
    this.state.error.set('');
    this.state.saved.set(false);
    try {
      await firstValueFrom(this.api.saveContact(contact));
      this.state.saved.set(true);
    } catch (error) {
      this.fail(error as HttpErrorResponse);
    }
  }

  private cancel(id: string): void {
    this.api.cancel(id).subscribe({
      next: () => this.load(),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private load(): void {
    if (this.auth.can('bookings.create')) {
      this.api.loadMine().subscribe({
        error: (error: HttpErrorResponse) => this.fail(error),
      });
    }
  }

  private fail(error: HttpErrorResponse): void {
    this.state.error.set(this.site.errorText(error));
  }
}
