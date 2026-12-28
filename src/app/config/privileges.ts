import { Permission } from '../models/models';
import { TextKey } from './content';
import { IconName } from './icons';

/** The text naming a privilege. */
export const privilegeText = (permission: Permission) =>
  `privilege.${permission.replace('.', '-')}` as TextKey;

export interface PrivilegeGroup {
  id: string;
  title: TextKey;
  icon: IconName;
  items: Permission[];
}

/** The privileges as the Privileges page groups them. */
export const PRIVILEGE_GROUPS: readonly PrivilegeGroup[] = [
  {
    id: 'appointments',
    title: 'manage.appointments',
    icon: 'calendar-days',
    items: ['bookings.read', 'bookings.update', 'bookings.delete'],
  },
  {
    id: 'money',
    title: 'privileges.group-money',
    icon: 'banknotes',
    items: ['finances.read', 'finances.update'],
  },
  {
    id: 'photos',
    title: 'manage.photos',
    icon: 'photo',
    items: ['photos.update', 'photos.delete'],
  },
  {
    id: 'offers',
    title: 'manage.offers',
    icon: 'tag',
    items: ['offers.create', 'offers.update', 'offers.delete'],
  },
  {
    id: 'services',
    title: 'manage.services',
    icon: 'sparkles',
    items: ['services.create', 'services.update', 'services.delete'],
  },
  {
    id: 'site',
    title: 'privileges.group-site',
    icon: 'paint-brush',
    items: ['content.update', 'design.update'],
  },
  {
    id: 'users',
    title: 'manage.users',
    icon: 'users',
    items: ['users.read', 'users.update', 'users.block', 'users.delete', 'permissions.update'],
  },
];
