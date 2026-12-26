import { ColDef } from 'ag-grid-community';
import {
  GridAction,
  actionsColumn,
} from '../../../../../@shared/components/data-grid/grids/grid-actions';
import { TextKey } from '../../../../../config/content';
import { CatalogItem } from '../../../../../models/models';

export interface CatalogActions {
  /** Missing when the signed-in user may not do it. */
  edit?: (item: CatalogItem) => void;
  remove?: (item: CatalogItem) => void;
}

export function catalogColumns(
  text: (key: TextKey) => string,
  { edit, remove }: CatalogActions,
): ColDef<CatalogItem>[] {
  const actions: GridAction<CatalogItem>[] = [];
  if (edit) {
    actions.push({ text: text('manage.edit'), icon: 'pencil-square', click: edit });
  }
  if (remove) {
    actions.push({ text: text('manage.delete'), icon: 'trash', click: remove });
  }
  const columns: ColDef<CatalogItem>[] = [
    { field: 'title', headerName: text('manage.title') },
    {
      field: 'description',
      headerName: text('manage.description'),
      flex: 2,
      tooltipField: 'description',
    },
  ];
  return actions.length ? [...columns, actionsColumn(actions.length * 110, actions)] : columns;
}
