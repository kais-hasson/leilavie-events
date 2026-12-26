import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { TextKey } from '../../../../../config/content';
import { PRIVILEGE_GROUPS, PrivilegeGroup, privilegeText } from '../../../../../config/privileges';
import {
  ASSIGNABLE_PERMISSIONS,
  EDITABLE_ROLES,
  EditableRole,
  Permission,
  Role,
  User,
} from '../../../../../models/models';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { RolePrivileges } from '../services/manage-privileges.service';

/** How a staff member's privilege compares with their role's. */
export type PrivilegeView = 'inherited' | 'granted' | 'denied' | 'none';

const NOTHING: RolePrivileges = { MANAGER: [], EMPLOYEE: [] };

@Injectable()
export class ManagePrivilegesState {
  private readonly auth = inject(AuthState);
  private readonly site = inject(SiteState);

  readonly level = signal<'role' | 'user'>('role');
  readonly roles = signal<RolePrivileges>(NOTHING);
  readonly people = signal<User[]>([]);
  readonly roleId = signal<EditableRole>('MANAGER');
  readonly userId = signal('');

  readonly listSearch = signal('');
  readonly search = signal('');
  readonly only = signal<'all' | 'granted'>('all');
  readonly closed = signal<ReadonlySet<string>>(new Set());

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');
  /** What to do once the user agrees to discard the changes. */
  readonly pending = signal<(() => void) | null>(null);

  /** Only staff, and only those the signed-in user may change. */
  readonly staff = computed(() =>
    this.people().filter((user) => user.roles[0] !== 'CUSTOMER' && this.auth.canManage(user)),
  );
  readonly user = computed(() => this.staff().find((user) => user.id === this.userId()));
  readonly hasTarget = computed(() => this.level() === 'role' || !!this.user());

  readonly shownRoles = computed(() =>
    EDITABLE_ROLES.filter((role) => this.matches(this.roleName(role), this.listSearch())),
  );
  readonly shownStaff = computed(() =>
    this.staff().filter((user) =>
      this.matches(`${user.name} ${user.email} ${this.roleName(user.roles[0])}`, this.listSearch()),
    ),
  );

  /** Only what the signed-in user holds can be given or taken away. */
  readonly groups = computed<PrivilegeGroup[]>(() =>
    PRIVILEGE_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => this.auth.can(item)),
    })).filter((group) => group.items.length),
  );
  readonly items = computed(() => this.groups().flatMap((group) => group.items));

  readonly saved = computed<ReadonlySet<Permission>>(
    () =>
      new Set(
        this.level() === 'role' ? this.roles()[this.roleId()] : (this.user()?.permissions ?? []),
      ),
  );
  /** The checks on screen; they follow what is saved until one is changed. */
  readonly checked = linkedSignal(() => this.saved());
  /** What the open person's role gives. */
  readonly fromRole = computed<ReadonlySet<Permission>>(() => {
    const role = this.user()?.roles[0];
    return new Set(role ? this.permissionsOf(role) : []);
  });

  readonly visibleGroups = computed(() =>
    this.groups()
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            this.matches(this.site.text(privilegeText(item)), this.search()) &&
            (this.only() === 'all' || this.checked().has(item)),
        ),
      }))
      .filter((group) => group.items.length),
  );

  readonly granted = computed(() => this.items().filter((item) => this.checked().has(item)).length);
  readonly fullGroups = computed(
    () => this.groups().filter((group) => this.count(group) === group.items.length).length,
  );
  readonly changes = computed(() => this.items().filter((item) => this.changed(item)).length);

  roleName(role: Role): string {
    return this.site.text(`manage.role-${role.toLowerCase()}` as TextKey);
  }

  /** How many of the group are on, whatever the search shows. */
  count(group: PrivilegeGroup): number {
    return this.whole(group).items.filter((item) => this.checked().has(item)).length;
  }

  total(group: PrivilegeGroup): number {
    return this.whole(group).items.length;
  }

  changed(item: Permission): boolean {
    return this.checked().has(item) !== this.saved().has(item);
  }

  changedIn(group: PrivilegeGroup): boolean {
    return this.whole(group).items.some((item) => this.changed(item));
  }

  view(item: Permission): PrivilegeView {
    if (this.checked().has(item)) {
      return this.fromRole().has(item) ? 'inherited' : 'granted';
    }
    return this.fromRole().has(item) ? 'denied' : 'none';
  }

  isOpen(group: PrivilegeGroup): boolean {
    return !this.closed().has(group.id) || !!this.search().trim() || this.only() !== 'all';
  }

  toggleGroup(id: string): void {
    this.closed.update((closed) => {
      const next = new Set(closed);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
  }

  collapseAll(): void {
    this.closed.set(new Set(this.groups().map((group) => group.id)));
  }

  expandAll(): void {
    this.closed.set(new Set());
  }

  set(items: readonly Permission[], on: boolean): void {
    this.checked.update((checked) => {
      const next = new Set(checked);
      items.forEach((item) => (on ? next.add(item) : next.delete(item)));
      return next;
    });
  }

  setVisible(on: boolean): void {
    this.set(
      this.visibleGroups().flatMap((group) => group.items),
      on,
    );
  }

  /** Checks exactly what the person's role gives. */
  followRole(): void {
    this.set(this.items(), false);
    this.set(
      this.items().filter((item) => this.fromRole().has(item)),
      true,
    );
  }

  discard(): void {
    this.checked.set(this.saved());
  }

  /** The whole list to save, keeping what the signed-in user cannot see. */
  chosen(): Permission[] {
    return ASSIGNABLE_PERMISSIONS.filter((item) => this.checked().has(item));
  }

  /** The person has exactly their role's privileges, so they need no list of their own. */
  sameAsRole(): boolean {
    return ASSIGNABLE_PERMISSIONS.every(
      (item) => this.checked().has(item) === this.fromRole().has(item),
    );
  }

  private permissionsOf(role: Role): readonly Permission[] {
    if (role === 'ADMIN') {
      return ASSIGNABLE_PERMISSIONS;
    }
    return role === 'CUSTOMER' ? [] : this.roles()[role];
  }

  private whole(group: PrivilegeGroup): PrivilegeGroup {
    return this.groups().find((item) => item.id === group.id) ?? group;
  }

  private matches(text: string, search: string): boolean {
    return text.toLowerCase().includes(search.trim().toLowerCase());
  }
}
