import { formatDate } from '@angular/common';
import { ColDef } from 'ag-grid-community';
import { actionsColumn } from '../../../@shared/components/data-grid/grids/grid-actions';
import { TextKey } from '../../../config/content';
import { Appointment } from '../../../models/models';

export function myAppointmentColumns(
  text: (key: TextKey) => string,
  cancel: (id: string) => void,
): ColDef<Appointment>[] {
  return [
    {
      field: 'date',
      headerName: text('manage.date'),
      sort: 'asc',
      minWidth: 170,
      valueFormatter: ({ value }) => formatDate(value, 'longDate', 'en-US'),
    },
    { field: 'note', headerName: text('manage.note'), tooltipField: 'note' },
    {
      field: 'status',
      headerName: text('manage.status'),
      valueFormatter: ({ value }) => text(`booking.${value}` as TextKey),
    },
    actionsColumn(170, [
      {
        text: text('booking.cancel'),
        icon: 'x-mark',
        visible: (row) => row.status === 'pending',
        click: (row) => cancel(row.id),
      },
    ]),
  ];
}
