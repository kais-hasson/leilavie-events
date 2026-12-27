import { ColDef } from 'ag-grid-community';
import { TextKey } from '../../../../../config/content';
import { count } from '../../../../../utils/count';
import { VisitPeriod } from '../states/manage-visitors.state';

export function visitorColumns(text: (key: TextKey) => string): ColDef<VisitPeriod>[] {
  const number = (field: 'visitors' | 'visits', name: TextKey): ColDef<VisitPeriod> => ({
    field,
    headerName: text(name),
    type: 'rightAligned',
    cellClass: ['ag-right-aligned-cell', 'font-sans'],
    minWidth: 100,
    valueFormatter: ({ value }) => count(value),
  });
  return [
    { field: 'name', headerName: text('dashboard.period'), minWidth: 90 },
    number('visitors', 'visitors.visitors'),
    number('visits', 'visitors.visits'),
  ];
}
