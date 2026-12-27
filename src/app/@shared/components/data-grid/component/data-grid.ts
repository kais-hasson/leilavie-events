import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import {
  AllCommunityModule,
  CellEditRequestEvent,
  ColDef,
  GetRowIdParams,
  ModuleRegistry,
} from 'ag-grid-community';
import { gridTheme } from '../../../../config/grid-theme';
import { PhoneState } from '../../../../state/phone.state';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';

ModuleRegistry.registerModules([AllCommunityModule]);

/** AG Grid with the site's look, a search box and pages. */
@Component({
  imports: [AgGridAngular, LineIcon],
  selector: 'app-data-grid',
  styleUrl: './data-grid.scss',
  templateUrl: './data-grid.html',
})
export class DataGrid<T extends { id: string }> {
  readonly site = inject(SiteState);
  readonly rows = input.required<T[]>();
  readonly columns = input.required<ColDef<T>[]>();
  readonly emptyText = input('');
  readonly pageSize = input(10);
  /** On a phone each row becomes a card, so nothing is cut off. Turn it off for tables of numbers. */
  readonly cards = input(true);
  /** A cell was edited. The grid keeps the old value until `rows` changes. */
  readonly edited = output<CellEditRequestEvent<T>>();

  private readonly phone = inject(PhoneState).isPhone;
  readonly asCards = computed(() => this.cards() && this.phone());
  /** The buttons stay in view while a wide table scrolls; a phone has no room for that. */
  readonly shownColumns = computed(() =>
    this.columns().map((column): ColDef<T> => {
      const actions = column.colId === 'actions';
      const pinned = actions && !this.phone() ? 'right' : column.pinned;
      return {
        ...column,
        ...(actions && { headerName: this.site.text('manage.actions') }),
        ...(pinned && { pinned, cellClass: 'grid-pinned', headerClass: 'grid-pinned' }),
      };
    }),
  );
  readonly search = signal('');
  readonly theme = gridTheme;
  /** Editors open over the page, so a short grid does not cut them off. */
  readonly popupParent = inject(DOCUMENT).body;
  readonly localeText = computed(() => ({
    noRowsToShow: this.emptyText() || this.site.text('manage.no-results'),
    noMatchingRows: this.site.text('manage.no-results'),
  }));
  readonly defaultColumn: ColDef<T> = {
    flex: 1,
    minWidth: 140,
    cellDataType: false,
    singleClickEdit: true,
    // The name a card shows before each value.
    cellStyle: ({ colDef }) => ({ '--label': JSON.stringify(colDef.headerName ?? '') }),
    // Search what is shown, not the stored value.
    getQuickFilterText: ({ api, node, column }) =>
      api.getCellValue({ rowNode: node, colKey: column, useFormatter: true }) ?? '',
  };
  private readonly grid = viewChild.required(AgGridAngular);
  readonly rowId = ({ data }: GetRowIdParams<T>) => data.id;

  /** Draws every cell again from `rows`. */
  refresh(): void {
    this.grid().api.refreshCells({ force: true });
  }
}
