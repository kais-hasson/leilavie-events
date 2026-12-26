import { ColDef } from 'ag-grid-community';
import { TextKey } from '../../../../../config/content';

export interface TextRow {
  id: TextKey;
  section: string;
  label: string;
  value: string;
}

export function textColumns(text: (key: TextKey) => string): ColDef<TextRow>[] {
  return [
    {
      field: 'section',
      headerName: text('manage.section'),
      flex: 0,
      width: 140,
      cellClass: 'capitalize',
    },
    { field: 'label', headerName: text('manage.text-name'), minWidth: 200 },
    {
      field: 'value',
      headerName: text('manage.value'),
      flex: 2,
      minWidth: 220,
      editable: true,
      cellClass: 'cursor-text',
      tooltipField: 'value',
      // Shift+Enter starts a new line; Enter saves.
      cellEditor: 'agLargeTextCellEditor',
      cellEditorPopup: true,
      cellEditorParams: { maxLength: 2000, rows: 5, cols: 50 },
    },
  ];
}
