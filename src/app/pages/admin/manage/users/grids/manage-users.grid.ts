import { ColDef } from 'ag-grid-community';
import {
  GridAction,
  actionsColumn,
} from '../../../../../@shared/components/data-grid/grids/grid-actions';
import {
  GridSelect,
  GridSelectOptions,
} from '../../../../../@shared/components/data-grid/grids/grid-select';
import { TextKey } from '../../../../../config/content';
import { ROLES, Role, User } from '../../../../../models/models';

export interface UserColumnOptions {
  /** Missing when the signed-in user cannot change roles. */
  changeRole?: (user: User, role: Role) => void;
  blockBooking: boolean;
  /** Missing when the signed-in user cannot change privileges. */
  editPrivileges?: (user: User) => void;
  /** Missing when the signed-in user may not delete users. */
  remove?: (user: User) => void;
  canManage: (user: User) => boolean;
}

export function userColumns(
  text: (key: TextKey) => string,
  { changeRole, blockBooking, editPrivileges, remove, canManage }: UserColumnOptions,
): ColDef<User>[] {
  const roleName = (role: Role) => text(`manage.role-${role.toLowerCase()}` as TextKey);
  const columns: ColDef<User>[] = [
    { field: 'name', headerName: text('manage.name') },
    { field: 'email', headerName: text('manage.email'), minWidth: 200 },
    { field: 'phone', headerName: text('auth.phone'), minWidth: 160 },
    { field: 'address', headerName: text('auth.address'), minWidth: 200, tooltipField: 'address' },
    {
      colId: 'role',
      headerName: text('manage.role'),
      valueGetter: ({ data }) => data?.roles[0],
      valueFormatter: ({ value }) => (value ? roleName(value) : ''),
      cellRenderer: GridSelect,
      cellRendererParams: {
        options: ROLES.map((role) => ({ value: role, text: roleName(role) })),
        enabled: (user) => !!changeRole && canManage(user),
        change: (user, role) => changeRole?.(user, role as Role),
      } satisfies GridSelectOptions<User>,
    },
    {
      field: 'bookingBlocked',
      headerName: text('manage.booking-blocked'),
      cellDataType: 'boolean',
      // Only the box itself changes it, not a press beside it.
      singleClickEdit: false,
      editable: ({ data }) => blockBooking && !!data && canManage(data),
      getQuickFilterText: () => '',
    },
  ];
  const actions: GridAction<User>[] = [];
  if (editPrivileges) {
    actions.push({
      text: text('manage.privileges'),
      icon: 'key',
      visible: (user) => user.roles[0] !== 'CUSTOMER' && canManage(user),
      click: editPrivileges,
    });
  }
  if (remove) {
    actions.push({ text: text('manage.delete'), icon: 'trash', visible: canManage, click: remove });
  }
  const width = (editPrivileges ? 140 : 0) + (remove ? 100 : 0);
  return actions.length ? [...columns, actionsColumn(width, actions)] : columns;
}
