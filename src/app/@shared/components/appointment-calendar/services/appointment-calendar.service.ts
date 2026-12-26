import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Appointment } from '../../../../models/models';
import { AppointmentsState } from '../../../../state/appointments.state';
import { tap } from 'rxjs';
import { APPOINTMENT_CALENDAR_URLS } from '../drivers/appointment-calendar.urls';

@Injectable()
export class AppointmentCalendarService {
  private readonly http = inject(HttpClient);
  private readonly appointments = inject(AppointmentsState);

  loadMine() {
    return this.http
      .get<Appointment[]>(APPOINTMENT_CALENDAR_URLS.api.mine)
      .pipe(tap((items) => this.appointments.set(items)));
  }

  cancel(id: string) {
    return this.http.delete<void>(APPOINTMENT_CALENDAR_URLS.api.appointment(id));
  }

  request(date: string, note: string) {
    return this.http.post<Appointment>(APPOINTMENT_CALENDAR_URLS.api.request, { date, note });
  }
}
