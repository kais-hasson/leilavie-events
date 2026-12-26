import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Appointment, Contact, User } from '../../../models/models';
import { AppointmentsState } from '../../../state/appointments.state';
import { AuthState } from '../../../state/auth.state';
import { tap } from 'rxjs';
import { ACCOUNT_URLS } from '../drivers/account.urls';

@Injectable()
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly appointments = inject(AppointmentsState);

  private readonly auth = inject(AuthState);

  saveContact(contact: Contact) {
    return this.http
      .patch<User>(ACCOUNT_URLS.api.me, contact)
      .pipe(tap((user) => this.auth.setUser(user)));
  }

  loadMine() {
    return this.http
      .get<Appointment[]>(ACCOUNT_URLS.api.mine)
      .pipe(tap((items) => this.appointments.set(items)));
  }

  cancel(id: string) {
    return this.http.delete<void>(ACCOUNT_URLS.api.appointment(id));
  }

  resendVerification() {
    return this.http.post<void>(ACCOUNT_URLS.api.resendVerification, null);
  }
}
