import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EditableRole, Permission, User } from '../../../../../models/models';
import { MANAGE_PRIVILEGES_URLS } from '../drivers/manage-privileges.urls';

export type RolePrivileges = Record<EditableRole, Permission[]>;

@Injectable()
export class ManagePrivilegesService {
  private readonly http = inject(HttpClient);

  getRoles() {
    return this.http.get<{ roles: RolePrivileges }>(MANAGE_PRIVILEGES_URLS.api.all);
  }

  getUsers() {
    return this.http.get<User[]>(MANAGE_PRIVILEGES_URLS.api.users);
  }

  setRole(role: EditableRole, permissions: Permission[]) {
    return this.http.put<void>(MANAGE_PRIVILEGES_URLS.api.role(role), { permissions });
  }

  /** `null` returns the user to their role's privileges. */
  setUser(id: string, permissions: Permission[] | null) {
    return this.http.put<User>(MANAGE_PRIVILEGES_URLS.api.user(id), { permissions });
  }
}
