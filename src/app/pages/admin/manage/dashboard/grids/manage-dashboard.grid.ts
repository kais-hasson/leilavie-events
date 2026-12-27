import { ColDef } from 'ag-grid-community';
import { moneyColumn } from '../../../../../@shared/components/data-grid/grids/money-column';
import { TextKey } from '../../../../../config/content';
import { money } from '../../../../../utils/money';
import { Period, Totals } from '../states/manage-dashboard.state';

export function periodColumns(
  text: (key: TextKey) => string,
  /** The period stays in view while the numbers scroll. */
  phone: boolean,
): ColDef<Period>[] {
  const number = (field: keyof Totals, name: TextKey): ColDef<Period> => ({
    field,
    headerName: text(name),
    type: 'rightAligned',
    cellClass: ['ag-right-aligned-cell', 'font-sans'],
    minWidth: 120,
    valueFormatter: ({ value }) => String(value),
  });
  const amount = (
    field: keyof Totals,
    name: TextKey,
    kind: 'in' | 'out' | 'profit',
  ): ColDef<Period> => ({
    ...number(field, name),
    ...moneyColumn<Period>(kind),
    valueFormatter: ({ value }) => money(value),
  });
  return [
    {
      field: 'name',
      headerName: text('dashboard.period'),
      minWidth: 80,
      pinned: phone ? 'left' : null,
      width: 80,
    },
    number('accepted', 'manage.appointments'),
    number('went', 'prices.attended'),
    amount('received', 'dashboard.received', 'in'),
    amount('spent', 'dashboard.spent', 'out'),
    amount('taxes', 'dashboard.taxes', 'out'),
    amount('profit', 'dashboard.profit', 'profit'),
  ];
}
