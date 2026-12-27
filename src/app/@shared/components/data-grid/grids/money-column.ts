import { CellClassParams, ColDef } from 'ag-grid-community';

/** The look of a column of money; its color tells what the money is. Empty and zero stay plain. */
export function moneyColumn<T>(kind: 'in' | 'out' | 'profit'): ColDef<T> {
  const profit = kind === 'profit';
  return {
    type: 'rightAligned',
    cellClass: ['ag-right-aligned-cell', 'font-sans'],
    cellClassRules: {
      'cell-in': ({ value }: CellClassParams<T>) => kind === 'in' && value > 0,
      'cell-out': ({ value }: CellClassParams<T>) => kind === 'out' && value > 0,
      'cell-profit': ({ value }: CellClassParams<T>) => profit && value > 0,
      'cell-loss': ({ value }: CellClassParams<T>) => profit && value < 0,
    },
  };
}
