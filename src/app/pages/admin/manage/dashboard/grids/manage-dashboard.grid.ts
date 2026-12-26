import { ColDef } from 'ag-grid-community';
import { TextKey } from '../../../../../config/content';
import { money } from '../../../../../utils/money';
import { Period, Totals } from '../states/manage-dashboard.state';

export function periodColumns(
  text: (key: TextKey) => string,
  /** The period stays in view while the numbers scroll. */
  phone: boolean,
): ColDef<Period>[] {
  const number = (field: keyof Totals, name: TextKey, isMoney = true): ColDef<Period> => ({
    field,
    headerName: text(name),
    type: 'rightAligned',
    cellClass: ['ag-right-aligned-cell', 'font-sans'],
    minWidth: 120,
    valueFormatter: ({ value }) => (isMoney ? money(value) : String(value)),
  });
  return [
    {
      field: 'name',
      headerName: text('dashboard.period'),
      minWidth: 80,
      pinned: phone ? 'left' : null,
      width: 80,
    },
    number('accepted', 'manage.appointments', false),
    number('went', 'prices.attended', false),
    number('received', 'dashboard.received'),
    number('spent', 'dashboard.spent'),
    number('taxes', 'dashboard.taxes'),
    number('profit', 'dashboard.profit'),
  ];
}
