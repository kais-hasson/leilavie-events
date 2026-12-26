import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject } from '@angular/core';
import { Observable, firstValueFrom, forkJoin, of, tap } from 'rxjs';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { Modal } from '../../../../../@shared/components/modal/component/modal';
import { TextKey } from '../../../../../config/content';
import { privilegeText } from '../../../../../config/privileges';
import { EditableRole, Permission } from '../../../../../models/models';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { ManageState } from '../../states/manage.state';
import { ManagePrivilegesService } from '../services/manage-privileges.service';
import { ManagePrivilegesState, PrivilegeView } from '../states/manage-privileges.state';

/** Pick a role or a staff member on the left, then check what they may do. */
@Component({
  imports: [LineIcon, Modal],
  providers: [ManagePrivilegesService, ManagePrivilegesState],
  selector: 'app-manage-privileges',
  styleUrl: './manage-privileges.scss',
  templateUrl: './manage-privileges.html',
})
export class ManagePrivileges {
  private readonly api = inject(ManagePrivilegesService);
  private readonly auth = inject(AuthState);
  private readonly manage = inject(ManageState);
  readonly site = inject(SiteState);
  readonly state = inject(ManagePrivilegesState);
  readonly canSeeUsers = this.auth.can('users.read');
  readonly views: readonly PrivilegeView[] = ['inherited', 'granted', 'denied', 'none'];

  constructor() {
    const userId = this.manage.privilegesOf();
    if (userId) {
      this.manage.privilegesOf.set('');
      this.state.level.set('user');
      this.state.userId.set(userId);
    }
    this.manage.leaving.set((go) => this.leave(go));
    inject(DestroyRef).onDestroy(() => this.manage.leaving.set(null));
    void this.run(this.load()).then(() => this.state.loading.set(false));
  }

  text(key: TextKey): string {
    return this.site.text(key);
  }

  label(item: Permission): string {
    return this.site.text(privilegeText(item));
  }

  viewLabel(view: PrivilegeView): string {
    return this.site.text(`privileges.view-${view}`);
  }

  viewCount(view: PrivilegeView): number {
    return this.state.items().filter((item) => this.state.view(item) === view).length;
  }

  initials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('');
  }

  setLevel(level: 'role' | 'user'): void {
    if (level !== this.state.level()) {
      this.leave(() => {
        this.state.level.set(level);
        this.state.listSearch.set('');
      });
    }
  }

  pickRole(role: EditableRole): void {
    if (role !== this.state.roleId()) {
      this.leave(() => this.state.roleId.set(role));
    }
  }

  pickUser(id: string): void {
    if (id !== this.state.userId()) {
      this.leave(() => this.state.userId.set(id));
    }
  }

  discardAndGo(): void {
    const go = this.state.pending();
    this.state.pending.set(null);
    this.state.discard();
    go?.();
  }

  async save(): Promise<void> {
    const permissions = this.state.chosen();
    const user = this.state.user();
    let request: Observable<unknown>;
    if (this.state.level() === 'role') {
      request = this.api.setRole(this.state.roleId(), permissions);
    } else if (user) {
      request = this.api.setUser(user.id, this.state.sameAsRole() ? null : permissions);
    } else {
      return;
    }
    this.state.saving.set(true);
    if (await this.run(request)) {
      // The change may apply to the signed-in user too.
      await this.run(this.auth.refresh());
      if (this.auth.can('permissions.update')) {
        await this.run(this.load());
      }
    }
    this.state.saving.set(false);
  }

  /** Asks first when there are unsaved changes. */
  private leave(go: () => void): void {
    if (this.state.changes()) {
      this.state.pending.set(go);
    } else {
      go();
    }
  }

  private load(): Observable<unknown> {
    return forkJoin({
      roles: this.api.getRoles(),
      people: this.canSeeUsers ? this.api.getUsers() : of([]),
    }).pipe(
      tap(({ roles, people }) => {
        this.state.roles.set(roles.roles);
        this.state.people.set(people);
      }),
    );
  }

  private async run(request: Observable<unknown>): Promise<boolean> {
    this.state.error.set('');
    try {
      await firstValueFrom(request);
      return true;
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
      return false;
    }
  }
}
