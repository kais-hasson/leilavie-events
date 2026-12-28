import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Appointment } from '../../../../../models/models';
import { MANAGE_APPOINTMENTS_URLS } from '../drivers/manage-appointments.urls';

@Injectable()
export class ManageAppointmentsService {
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<Appointment[]>(MANAGE_APPOINTMENTS_URLS.api.all);
  }

  decide(id: string, status: 'approved' | 'rejected') {
    return this.http.patch<Appointment>(MANAGE_APPOINTMENTS_URLS.api.appointment(id), { status });
  }

  remove(id: string) {
    return this.http.delete<void>(MANAGE_APPOINTMENTS_URLS.api.appointment(id));
  }
}
