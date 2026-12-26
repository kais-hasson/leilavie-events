import { Injectable, signal } from '@angular/core';
import { User } from '../../../../../models/models';

@Injectable()
export class ManageUsersState {
  readonly users = signal<User[]>([]);
  readonly error = signal('');

  replace(user: User): void {
    this.users.update((users) => users.map((item) => (item.id === user.id ? user : item)));
  }
}
