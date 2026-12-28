import { formatDate } from '@angular/common';
import { ColDef } from 'ag-grid-community';
import {
  GridAction,
  actionsColumn,
} from '../../../../../@shared/components/data-grid/grids/grid-actions';
import { bookingColumns } from '../../../../../@shared/components/data-grid/grids/booking-columns';
import { TextKey } from '../../../../../config/content';
import { Appointment } from '../../../../../models/models';

export function appointmentColumns(
  text: (key: TextKey) => string,
  canDecide: boolean,
  decide: (id: string, status: 'approved' | 'rejected') => void,
  /** Missing when the signed-in user does not handle prices. */
  price?: () => void,
  /** Missing when the signed-in user may not delete. */
  remove?: (row: Appointment) => void,
): ColDef<Appointment>[] {
  const pending = (row: Appointment) => row.status === 'pending';
  const columns: ColDef<Appointment>[] = [
    {
      field: 'date',
      headerName: text('manage.date'),
      sort: 'asc',
      minWidth: 170,
      valueFormatter: ({ value }) => formatDate(value, 'longDate', 'en-US'),
    },
    { field: 'customerName', headerName: text('manage.customer') },
    { field: 'customerEmail', headerName: text('manage.email'), minWidth: 200 },
    { field: 'customerPhone', headerName: text('auth.phone'), minWidth: 160 },
    {
      field: 'customerAddress',
      headerName: text('auth.address'),
      minWidth: 200,
      tooltipField: 'customerAddress',
    },
    ...bookingColumns(text),
    {
      field: 'status',
      headerName: text('manage.status'),
      minWidth: 120,
      valueFormatter: ({ value }) => text(`booking.${value}` as TextKey),
    },
  ];
  const actions: GridAction<Appointment>[] = [];
  if (canDecide) {
    actions.push(
      {
        text: text('manage.approve'),
        icon: 'check',
        visible: pending,
        click: (row) => decide(row.id, 'approved'),
      },
      {
        text: text('manage.reject'),
        icon: 'x-mark',
        visible: pending,
        click: (row) => decide(row.id, 'rejected'),
      },
    );
  }
  if (price) {
    actions.push({
      text: text('prices.price'),
      icon: 'banknotes',
      visible: (row) => row.status === 'approved',
      click: price,
    });
  }
  if (remove) {
    actions.push({ text: text('manage.delete'), icon: 'trash', click: remove });
  }
  // Approve and Reject are never beside Price.
  const width = (canDecide ? 250 : price ? 110 : 0) + (remove ? 100 : 0);
  return actions.length ? [...columns, actionsColumn(width, actions)] : columns;
}
