import { ManageAppointmentsService } from '../services/manage-appointments.service';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { DeleteDialog } from '../../../../../@shared/components/delete-dialog/component/delete-dialog';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { ManageState } from '../../states/manage.state';
import { appointmentColumns } from '../grids/manage-appointments.grid';
import { ManageAppointmentsState } from '../states/manage-appointments.state';

@Component({
  imports: [DataGrid, DatePipe, DeleteDialog],
  providers: [ManageAppointmentsService, ManageAppointmentsState],
  selector: 'app-manage-appointments',
  styleUrl: './manage-appointments.scss',
  templateUrl: './manage-appointments.html',
})
export class ManageAppointments {
  readonly api = inject(ManageAppointmentsService);
  private readonly auth = inject(AuthState);
  private readonly manage = inject(ManageState);
  readonly site = inject(SiteState);
  readonly state = inject(ManageAppointmentsState);
  readonly columns = computed(() =>
    appointmentColumns(
      (key) => this.site.text(key),
      this.auth.can('bookings.update'),
      (id, status) => this.decide(id, status),
      this.auth.can('finances.read') ? () => this.manage.open('prices') : undefined,
      this.auth.can('bookings.delete') ? (row) => this.state.deleting.set(row) : undefined,
    ),
  );

  constructor() {
    this.load();
  }

  deleted(): void {
    this.state.deleting.set(null);
    this.load();
  }

  private decide(id: string, status: 'approved' | 'rejected'): void {
    this.state.error.set('');
    this.api.decide(id, status).subscribe({
      next: () => this.load(),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private load(): void {
    this.api.getAll().subscribe({
      next: (appointments) => this.state.appointments.set(appointments),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  private fail(error: HttpErrorResponse): void {
    this.state.error.set(this.site.errorText(error));
  }
}
