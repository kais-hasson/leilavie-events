import { Injectable, computed, inject, signal } from '@angular/core';
import { Appointment } from '../../../../models/models';
import { today } from '../../../../utils/dates';
import { AppointmentsState } from '../../../../state/appointments.state';

export interface Day {
  date: string;
  number: number;
  past: boolean;
  today: boolean;
  appointment?: Appointment;
}

const isoDate = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

@Injectable()
export class AppointmentCalendarState {
  private readonly appointments = inject(AppointmentsState);

  private readonly today = today();

  /** First day of the month on screen. */
  readonly month = signal(
    new Date(Number(this.today.slice(0, 4)), Number(this.today.slice(5, 7)) - 1, 1),
  );
  readonly selected = signal('');
  readonly message = signal('');
  readonly error = signal('');
  readonly cancelling = signal(false);

  /** Empty cells before the first day of the month. */
  readonly blanks = computed(() => Array.from({ length: this.month().getDay() }));

  /** The first day of a month before or after the one on screen. */
  monthAt(step: number): Date {
    return new Date(this.month().getFullYear(), this.month().getMonth() + step, 1);
  }

  readonly days = computed<Day[]>(() => {
    const year = this.month().getFullYear();
    const month = this.month().getMonth();
    const mine = this.appointments.mine().filter((item) => item.status !== 'rejected');
    return Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, index) => {
      const date = isoDate(year, month, index + 1);
      return {
        date,
        number: index + 1,
        past: date < this.today,
        today: date === this.today,
        appointment: mine.find((item) => item.date === date),
      };
    });
  });

  /** The day someone looked at last. */
  readonly shownDate = signal('');
  /** That day, or the first free one of the month. */
  readonly shown = computed(() => {
    const days = this.days();
    return (
      days.find((day) => day.date === this.shownDate()) ??
      days.find((day) => !day.past && !day.appointment) ??
      days[0]
    );
  });

  readonly selectedAppointment = computed(
    () => this.days().find((day) => day.date === this.selected())?.appointment,
  );
}
