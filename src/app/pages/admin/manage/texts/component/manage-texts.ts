import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { CellEditRequestEvent } from 'ag-grid-community';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { EditorState } from '../../../../../state/editor.state';
import { SiteState } from '../../../../../state/site.state';
import { TextRow, textColumns } from '../grids/manage-texts.grid';
import { ManageTextsService } from '../services/manage-texts.service';
import { ManageTextsState } from '../states/manage-texts.state';

@Component({
  imports: [DataGrid, LineIcon],
  providers: [ManageTextsService, ManageTextsState],
  selector: 'app-manage-texts',
  styleUrl: './manage-texts.scss',
  templateUrl: './manage-texts.html',
})
export class ManageTexts {
  private readonly api = inject(ManageTextsService);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly state = inject(ManageTextsState);
  readonly columns = computed(() => textColumns((key) => this.site.text(key)));

  save({ data, newValue }: CellEditRequestEvent<TextRow>): void {
    this.state.error.set('');
    this.api.save({ [data.id]: newValue ?? '' }).subscribe({
      error: (error: HttpErrorResponse) => this.state.error.set(this.site.errorText(error)),
    });
  }
}
