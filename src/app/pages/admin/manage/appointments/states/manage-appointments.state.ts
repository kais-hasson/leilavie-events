import { Injectable, signal } from '@angular/core';
import { Appointment } from '../../../../../models/models';

@Injectable()
export class ManageAppointmentsState {
  readonly appointments = signal<Appointment[]>([]);
  /** The one to confirm deleting. */
  readonly deleting = signal<Appointment | null>(null);
  readonly error = signal('');
}
