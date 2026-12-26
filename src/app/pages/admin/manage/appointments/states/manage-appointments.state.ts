import { Injectable, signal } from '@angular/core';
import { Appointment } from '../../../../../models/models';

@Injectable()
export class ManageAppointmentsState {
  readonly appointments = signal<Appointment[]>([]);
  readonly error = signal('');
}
