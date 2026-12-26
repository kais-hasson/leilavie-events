import { Component, signal } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { IconName } from '../../../../config/icons';
import { LineIcon } from '../../line-icon/component/line-icon';

export interface GridAction<T> {
  text: string;
  icon: IconName;
  visible?: (row: T) => boolean;
  click: (row: T) => void;
}

type Params<T> = ICellRendererParams<T> & { actions: GridAction<T>[] };

/** The buttons at the end of a row. */
@Component({
  imports: [LineIcon],
  selector: 'app-grid-actions',
  styleUrl: './grid-actions.scss',
  templateUrl: './grid-actions.html',
})
export class GridActions<T> implements ICellRendererAngularComp {
  readonly row = signal<T | undefined>(undefined);
  readonly actions = signal<GridAction<T>[]>([]);

  agInit(params: Params<T>): void {
    this.refresh(params);
  }

  refresh({ data, actions }: Params<T>): boolean {
    this.row.set(data);
    this.actions.set(actions.filter((action) => data && (action.visible?.(data) ?? true)));
    return true;
  }
}

export function actionsColumn<T>(width: number, actions: GridAction<T>[]): ColDef<T> {
  return {
    colId: 'actions',
    headerName: '',
    flex: 0,
    width,
    minWidth: width,
    sortable: false,
    resizable: false,
    getQuickFilterText: () => '',
    cellRenderer: GridActions,
    cellRendererParams: { actions },
  };
}
