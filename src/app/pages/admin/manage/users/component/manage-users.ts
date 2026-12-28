import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, viewChild } from '@angular/core';
import { CellEditRequestEvent } from 'ag-grid-community';
import { Observable } from 'rxjs';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { DeleteDialog } from '../../../../../@shared/components/delete-dialog/component/delete-dialog';
import { User } from '../../../../../models/models';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { ManageState } from '../../states/manage.state';
import { userColumns } from '../grids/manage-users.grid';
import { ManageUsersService } from '../services/manage-users.service';
import { ManageUsersState } from '../states/manage-users.state';

@Component({
  imports: [DataGrid, DeleteDialog],
  providers: [ManageUsersService, ManageUsersState],
  selector: 'app-manage-users',
  styleUrl: './manage-users.scss',
  templateUrl: './manage-users.html',
})
export class ManageUsers {
  readonly api = inject(ManageUsersService);
  private readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  private readonly manage = inject(ManageState);
  readonly state = inject(ManageUsersState);
  private readonly grid = viewChild.required<DataGrid<User>>(DataGrid);
  readonly columns = computed(() =>
    userColumns((key) => this.site.text(key), {
      changeRole: this.auth.can('users.update')
        ? (user, role) => this.save(this.api.setRole(user.id, role))
        : undefined,
      blockBooking: this.auth.can('users.block'),
      editPrivileges: this.auth.can('permissions.update')
        ? (user) => this.manage.openPrivileges(user.id)
        : undefined,
      remove: this.auth.can('users.delete') ? (user) => this.state.deleting.set(user) : undefined,
      canManage: (user) => this.auth.canManage(user),
    }),
  );

  constructor() {
    this.api.getAll().subscribe({
      next: (users) => this.state.users.set(users),
      error: (error: HttpErrorResponse) => this.fail(error),
    });
  }

  setBooking({ data, newValue }: CellEditRequestEvent<User>): void {
    this.save(this.api.setBooking(data.id, newValue));
  }

  deleted(id: string): void {
    this.state.deleting.set(null);
    this.state.remove(id);
  }

  private save(request: Observable<User>): void {
    this.state.error.set('');
    request.subscribe({
      next: (user) => this.state.replace(user),
      error: (error: HttpErrorResponse) => {
        this.fail(error);
        // Puts the saved values back on screen.
        this.grid().refresh();
      },
    });
  }

  private fail(error: HttpErrorResponse): void {
    this.state.error.set(this.site.errorText(error));
  }
}
