import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Role, User } from '../../../../../models/models';
import { MANAGE_USERS_URLS } from '../drivers/manage-users.urls';

@Injectable()
export class ManageUsersService {
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<User[]>(MANAGE_USERS_URLS.api.all);
  }

  setRole(id: string, role: Role) {
    return this.http.patch<User>(MANAGE_USERS_URLS.api.role(id), { role });
  }

  setBooking(id: string, blocked: boolean) {
    return this.http.patch<User>(MANAGE_USERS_URLS.api.booking(id), { blocked });
  }

  remove(id: string) {
    return this.http.delete<void>(MANAGE_USERS_URLS.api.one(id));
  }
}
