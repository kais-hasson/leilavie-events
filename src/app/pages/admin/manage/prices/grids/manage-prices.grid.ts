import { formatDate } from '@angular/common';
import { ColDef } from 'ag-grid-community';
import { actionsColumn } from '../../../../../@shared/components/data-grid/grids/grid-actions';
import { moneyColumn } from '../../../../../@shared/components/data-grid/grids/money-column';
import { TextKey } from '../../../../../config/content';
import { Finance } from '../../../../../models/models';
import { money, profitOf } from '../../../../../utils/money';

export function priceColumns(
  text: (key: TextKey) => string,
  /** Missing when the signed-in user may only look. */
  edit?: (row: Finance) => void,
  remove: (row: Finance) => void = () => undefined,
): ColDef<Finance>[] {
  const amount = (
    name: TextKey,
    kind: 'in' | 'out' | 'profit',
    value: (row: Finance) => number | null,
  ): ColDef<Finance> => ({
    ...moneyColumn<Finance>(kind),
    colId: name,
    headerName: text(name),
    minWidth: 110,
    valueGetter: ({ data }) => (data && data.priceCents !== null ? value(data) : null),
    valueFormatter: ({ value }) => (value === null ? '—' : money(value)),
  });
  const columns: ColDef<Finance>[] = [
    {
      field: 'date',
      headerName: text('manage.date'),
      sort: 'desc',
      minWidth: 150,
      valueFormatter: ({ value }) => formatDate(value, 'mediumDate', 'en-US'),
    },
    { field: 'customerName', headerName: text('manage.customer') },
    amount('prices.price', 'in', (row) => row.priceCents),
    amount('prices.tax', 'out', (row) => row.taxCents),
    amount('prices.spent', 'out', (row) => row.spentCents),
    amount('prices.profit', 'profit', profitOf),
    {
      field: 'attended',
      headerName: text('prices.attended'),
      minWidth: 90,
      valueFormatter: ({ value }) => text(value ? 'prices.yes' : 'prices.no'),
    },
  ];
  if (edit) {
    columns.push(
      actionsColumn(210, [
        {
          text: text('prices.add'),
          icon: 'plus',
          visible: (row) => row.priceCents === null,
          click: edit,
        },
        {
          text: text('manage.edit'),
          icon: 'pencil-square',
          visible: (row) => row.priceCents !== null,
          click: edit,
        },
        {
          text: text('manage.delete'),
          icon: 'trash',
          visible: (row) => row.priceCents !== null,
          click: remove,
        },
      ]),
    );
  }
  return columns;
}
