import { Injectable, signal } from '@angular/core';
import { Appointment } from '../models/models';

/** The signed-in customer's appointments, shared by the calendar and the account page. */
@Injectable({ providedIn: 'root' })
export class AppointmentsState {
  private readonly items = signal<Appointment[]>([]);
  readonly mine = this.items.asReadonly();

  set(items: Appointment[]): void {
    this.items.set(items);
  }

  clear(): void {
    this.items.set([]);
  }
}
