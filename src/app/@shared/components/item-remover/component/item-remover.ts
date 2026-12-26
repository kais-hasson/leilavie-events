import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { CatalogItem, CatalogKind } from '../../../../models/models';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { Modal } from '../../modal/component/modal';
import { ItemRemoverService } from '../services/item-remover.service';
import { ItemRemoverState } from '../states/item-remover.state';

/** Asks before a service or an offer is deleted. */
@Component({
  imports: [Modal],
  providers: [ItemRemoverService, ItemRemoverState],
  selector: 'app-item-remover',
  styleUrl: './item-remover.scss',
  templateUrl: './item-remover.html',
})
export class ItemRemover {
  private readonly api = inject(ItemRemoverService);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly state = inject(ItemRemoverState);
  readonly kind = input.required<CatalogKind>();
  readonly item = input.required<CatalogItem>();

  remove(): void {
    this.state.busy.set(true);
    this.state.error.set('');
    this.api.remove(this.kind(), this.item().id).subscribe({
      next: () => this.editor.close(),
      error: (error: HttpErrorResponse) => {
        this.state.busy.set(false);
        this.state.error.set(this.site.errorText(error));
      },
    });
  }
}
