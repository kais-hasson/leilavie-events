import { Injectable, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { ASSIGNABLE_PERMISSIONS, Permission, User } from '../models/models';
import { AuthService } from '../services/auth.service';

/** Who is signed in. */
@Injectable({ providedIn: 'root' })
export class AuthState {
  private readonly api = inject(AuthService);
  private readonly currentUser = signal<User | null>(null);
  readonly user = this.currentUser.asReadonly();

  /** Only for showing controls: the API enforces. */
  can(permission: Permission): boolean {
    return !!this.currentUser()?.permissions?.includes(permission);
  }

  /** Nobody changes their own access, or that of someone holding more. */
  canManage(user: User): boolean {
    return (
      user.id !== this.currentUser()?.id &&
      ASSIGNABLE_PERMISSIONS.every((item) => !user.permissions.includes(item) || this.can(item))
    );
  }

  /** True for anyone with something to manage. */
  isStaff(): boolean {
    return !!this.currentUser()?.roles.some((role) => role !== 'CUSTOMER');
  }

  setUser(user: User | null): void {
    this.currentUser.set(user);
  }

  logout() {
    return this.api.logout().pipe(tap(() => this.currentUser.set(null)));
  }

  /** Reads the session from the server. */
  refresh() {
    return this.api.me().pipe(
      tap({
        next: (user) => this.currentUser.set(user),
        error: () => this.currentUser.set(null),
      }),
    );
  }
}
