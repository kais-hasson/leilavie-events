import { AppointmentCalendarService } from '../services/appointment-calendar.service';
import { APPOINTMENT_CALENDAR_URLS } from '../drivers/appointment-calendar.urls';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  untracked,
  viewChild,
} from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AppointmentsState } from '../../../../state/appointments.state';
import { AuthState } from '../../../../state/auth.state';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';
import { Modal } from '../../modal/component/modal';
import { bookingForm } from '../forms/appointment-calendar.form';
import { AppointmentCalendarState, Day } from '../states/appointment-calendar.state';

/** How the days are shown: a month of circles, a row of large days, or a printed invitation. */
export type CalendarLook = 'circles' | 'strip' | 'invitation';

@Component({
  imports: [DatePipe, RouterLink, FormRoot, FormField, LineIcon, Modal],
  providers: [AppointmentCalendarService, AppointmentCalendarState],
  selector: 'app-appointment-calendar',
  styleUrl: './appointment-calendar.scss',
  templateUrl: './appointment-calendar.html',
  // The row of days scrolls instead of widening the page.
  host: { class: 'min-w-0' },
})
export class AppointmentCalendar {
  readonly look = input.required<CalendarLook>();
  readonly urls = APPOINTMENT_CALENDAR_URLS;

  private readonly appointments = inject(AppointmentsState);
  private readonly api = inject(AppointmentCalendarService);
  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly state = inject(AppointmentCalendarState);
  readonly form = bookingForm((note) => this.send(note));
  /** A free day was picked: the dialog asks about the event. */
  readonly booking = computed(
    () => !!this.auth.user() && !!this.state.selected() && !this.state.selectedAppointment(),
  );

  /** Circles open the dialog at once; the other looks show the day first, with a button. */
  readonly canChoose = computed(() => {
    const { past, appointment } = this.state.shown();
    return (
      this.look() !== 'circles' &&
      this.auth.can('bookings.create') &&
      !this.auth.user()?.bookingBlocked &&
      !past &&
      !appointment
    );
  });
  private readonly strip = viewChild<ElementRef<HTMLElement>>('strip');

  constructor() {
    // Keeps the shown day in the middle of the row.
    afterRenderEffect(() => {
      const index = this.state.shown().number - 1;
      const strip = this.strip()?.nativeElement;
      const day = strip?.children[index];
      if (strip && day) {
        const { left, width } = day.getBoundingClientRect();
        const row = strip.getBoundingClientRect();
        strip.scrollLeft += left + width / 2 - row.left - row.width / 2;
      }
    });
    // Reloads when someone signs in or out.
    effect(() => {
      this.auth.user();
      untracked(() => {
        this.state.selected.set('');
        this.appointments.clear();
        this.refresh();
      });
    });
  }

  changeMonth(step: number): void {
    this.state.month.set(this.state.monthAt(step));
    this.state.selected.set('');
  }

  show(day: Day): void {
    if (this.look() === 'circles' || day.appointment || !this.auth.can('bookings.create')) {
      this.pick(day);
    } else {
      this.state.selected.set('');
      this.state.message.set('');
      this.state.error.set('');
    }
    this.state.shownDate.set(day.date);
  }

  isShown(day: Day): boolean {
    return (
      (this.look() === 'circles' ? this.state.selected() : this.state.shown().date) === day.date
    );
  }

  dayLabel(day: Day): string {
    return day.date + (day.appointment ? `, ${day.appointment.status}` : '');
  }

  dayClass(day: Day): string {
    const circles = this.look() === 'circles';
    if (circles ? day.appointment?.status === 'approved' : this.isShown(day)) {
      return 'border-accent bg-accent font-semibold text-on-accent';
    }
    if (day.appointment?.status === 'approved') {
      return 'border-primary bg-primary/40 font-semibold text-heading';
    }
    if (day.appointment || this.isShown(day)) {
      return 'border-accent bg-accent/15 font-semibold text-heading';
    }
    const border = this.look() === 'strip' ? 'border-accent/20' : 'border-transparent';
    return day.past
      ? `${border} text-body/40`
      : `${border} text-body hover:border-accent hover:bg-accent/10`;
  }

  pick(day: Day): void {
    this.state.error.set('');
    this.state.message.set('');
    if (!this.auth.user()) {
      this.state.message.set(this.site.text('booking.sign-in'));
    } else if (!this.auth.can('bookings.create')) {
      this.state.message.set(this.site.text('booking.staff'));
    } else if (this.auth.user()?.bookingBlocked && !day.appointment) {
      this.state.selected.set('');
    } else {
      this.state.selected.set(day.date);
      const location = this.form.location().value;
      if (!location()) {
        location.set(this.auth.user()?.address ?? '');
      }
    }
  }

  toggleService(title: string): void {
    this.form
      .services()
      .value.update((chosen) =>
        chosen.includes(title) ? chosen.filter((item) => item !== title) : [...chosen, title],
      );
  }

  close(): void {
    this.state.selected.set('');
    this.state.error.set('');
  }

  cancel(id: string): void {
    this.state.cancelling.set(true);
    this.api.cancel(id).subscribe({
      next: () => this.done(this.site.text('booking.cancelled')),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private async send(note: string): Promise<boolean> {
    this.state.error.set('');
    try {
      await firstValueFrom(this.api.request(this.state.selected(), note));
      this.done(this.site.text('booking.sent'));
      return true;
    } catch (error) {
      this.fail(error as HttpErrorResponse);
      return false;
    }
  }

  private done(message: string): void {
    this.state.cancelling.set(false);
    this.state.selected.set('');
    this.state.message.set(message);
    this.refresh();
  }

  private fail(error: HttpErrorResponse): void {
    this.state.cancelling.set(false);
    this.state.error.set(this.site.errorText(error));
  }

  private refresh(): void {
    if (this.auth.user() && this.auth.can('bookings.create')) {
      this.api.loadMine().subscribe({
        error: (error: HttpErrorResponse) => this.fail(error),
      });
    }
  }
}
