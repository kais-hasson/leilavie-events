import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { CatalogKind } from '../../../../../models/models';
import { AuthState } from '../../../../../state/auth.state';
import { EditorState } from '../../../../../state/editor.state';
import { SiteState } from '../../../../../state/site.state';
import { catalogColumns } from '../grids/manage-catalog.grid';

/** The services or offers as a table; they are edited in the same dialogs as on the pages. */
@Component({
  imports: [DataGrid, LineIcon],
  selector: 'app-manage-catalog',
  styleUrl: './manage-catalog.scss',
  templateUrl: './manage-catalog.html',
})
export class ManageCatalog {
  private readonly auth = inject(AuthState);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly kind = input.required<CatalogKind>();
  readonly error = signal('');
  readonly canAdd = computed(() => this.auth.can(`${this.kind()}.create`));
  readonly columns = computed(() => {
    const kind = this.kind();
    return catalogColumns((key) => this.site.text(key), {
      edit: this.auth.can(`${kind}.update`)
        ? (item) => this.editor.open({ type: 'item', kind, item })
        : undefined,
      remove: this.auth.can(`${kind}.delete`)
        ? (item) => this.editor.open({ type: 'remove', kind, item })
        : undefined,
    });
  });

  constructor() {
    // The same component serves both tabs, so load whenever the kind changes.
    effect(() => {
      const kind = this.kind();
      untracked(() => {
        this.error.set('');
        this.site.loadItems(kind).subscribe({
          error: (error: HttpErrorResponse) => this.error.set(this.site.errorText(error)),
        });
      });
    });
  }
}
