import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { CatalogItem, CatalogKind } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { Modal } from '../../modal/component/modal';
import { itemForm } from '../forms/item-editor.form';
import { ItemEditorService } from '../services/item-editor.service';
import { ItemEditorState } from '../states/item-editor.state';

/** Adds or edits a service or an offer. */
@Component({
  imports: [FormField, FormRoot, Modal],
  providers: [ItemEditorService, ItemEditorState],
  selector: 'app-item-editor',
  styleUrl: './item-editor.scss',
  templateUrl: './item-editor.html',
})
export class ItemEditor implements OnInit {
  private readonly api = inject(ItemEditorService);
  private readonly auth = inject(AuthState);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly state = inject(ItemEditorState);
  readonly kind = input.required<CatalogKind>();
  readonly item = input<CatalogItem>();
  readonly form = itemForm(this.state.model, () => this.save());
  readonly canUpload = computed(() => this.auth.can('photos.update'));
  readonly heading = computed(() => {
    if (this.item()) {
      return this.site.text('manage.edit');
    }
    return this.site.text(this.kind() === 'offers' ? 'manage.add-offer' : 'manage.add-service');
  });

  ngOnInit(): void {
    const item = this.item();
    if (item) {
      this.state.saved = item;
      this.form().reset({ title: item.title, description: item.description });
    }
  }

  choose(event: Event): void {
    this.state.photo = (event.target as HTMLInputElement).files?.[0];
  }

  private async save(): Promise<void> {
    this.state.error.set('');
    try {
      await this.api.save(this.kind(), this.state);
      this.editor.close();
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
    }
  }
}
