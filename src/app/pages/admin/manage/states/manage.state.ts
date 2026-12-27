import { Injectable, computed, inject, signal } from '@angular/core';
import { TextKey } from '../../../../config/content';
import { IconName } from '../../../../config/icons';
import { Permission } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';

interface Tab {
  id: string;
  title: TextKey;
  help: TextKey;
  icon: IconName;
  /** The tab shows for anyone holding one of these. */
  any: Permission[];
}

const TABS: Tab[] = [
  {
    id: 'dashboard',
    title: 'manage.dashboard',
    help: 'manage.dashboard-help',
    icon: 'chart-bar',
    any: ['finances.read'],
  },
  {
    id: 'visitors',
    title: 'manage.visitors',
    help: 'manage.visitors-help',
    icon: 'cursor-arrow-rays',
    any: ['finances.read'],
  },
  {
    id: 'site-data',
    title: 'manage.site-data',
    help: 'manage.site-data-help',
    icon: 'squares-2x2',
    any: ['finances.read'],
  },
  {
    id: 'appointments',
    title: 'manage.appointments',
    help: 'manage.appointments-help',
    icon: 'calendar-days',
    any: ['bookings.read'],
  },
  {
    id: 'prices',
    title: 'manage.prices',
    help: 'manage.prices-help',
    icon: 'banknotes',
    any: ['finances.read'],
  },
  {
    id: 'photos',
    title: 'manage.photos',
    help: 'manage.photo-help',
    icon: 'photo',
    any: ['photos.update', 'photos.delete'],
  },
  {
    id: 'offers',
    title: 'manage.offers',
    help: 'manage.offers-help',
    icon: 'tag',
    any: ['offers.create', 'offers.update', 'offers.delete'],
  },
  {
    id: 'services',
    title: 'manage.services',
    help: 'manage.services-help',
    icon: 'sparkles',
    any: ['services.create', 'services.update', 'services.delete'],
  },
  {
    id: 'texts',
    title: 'manage.texts',
    help: 'manage.texts-help',
    icon: 'document-text',
    any: ['content.update'],
  },
  {
    id: 'design',
    title: 'manage.design',
    help: 'manage.design-help',
    icon: 'paint-brush',
    any: ['design.update'],
  },
  {
    id: 'users',
    title: 'manage.users',
    help: 'manage.users-help',
    icon: 'users',
    any: ['users.read'],
  },
  {
    id: 'privileges',
    title: 'manage.privileges',
    help: 'manage.privileges-help',
    icon: 'key',
    any: ['permissions.update'],
  },
];

@Injectable()
export class ManageState {
  private readonly auth = inject(AuthState);
  /** The tab the user chose; empty means the first one allowed. */
  private readonly tab = signal('');
  readonly tabs = computed(() => TABS.filter((tab) => tab.any.some((item) => this.auth.can(item))));
  readonly active = computed(
    () => this.tabs().find((tab) => tab.id === this.tab()) ?? this.tabs()[0],
  );
  /** The staff member the Privileges tab opens on. */
  readonly privilegesOf = signal('');
  /** Set by a tab with unsaved changes: it runs `go` once the user agrees to leave. */
  readonly leaving = signal<((go: () => void) => void) | null>(null);

  open(id: string): void {
    const go = () => this.tab.set(id);
    const leaving = this.leaving();
    if (leaving && id !== this.active()?.id) {
      leaving(go);
    } else {
      go();
    }
  }

  openPrivileges(userId: string): void {
    this.privilegesOf.set(userId);
    this.open('privileges');
  }
}
