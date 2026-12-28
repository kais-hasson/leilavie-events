import { Injectable, signal } from '@angular/core';
import { User } from '../../../../../models/models';

@Injectable()
export class ManageUsersState {
  readonly users = signal<User[]>([]);
  /** The one to confirm deleting. */
  readonly deleting = signal<User | null>(null);
  readonly error = signal('');

  remove(id: string): void {
    this.users.update((users) => users.filter((user) => user.id !== id));
  }

  replace(user: User): void {
    this.users.update((users) => users.map((item) => (item.id === user.id ? user : item)));
  }
}
