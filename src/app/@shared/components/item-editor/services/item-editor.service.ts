import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CatalogKind } from '../../../../models/models';
import { CatalogService } from '../../../../services/catalog.service';
import { PhotosService } from '../../../../services/photos.service';
import { SiteState } from '../../../../state/site.state';
import { ItemEditorState } from '../states/item-editor.state';

@Injectable()
export class ItemEditorService {
  private readonly catalog = inject(CatalogService);
  private readonly photos = inject(PhotosService);
  private readonly site = inject(SiteState);

  /** Saves the texts, then the photo. After a failure, saving again does only what is left. */
  async save(kind: CatalogKind, state: ItemEditorState): Promise<void> {
    const value = state.model();
    const { saved } = state;
    if (!saved) {
      state.saved = await firstValueFrom(this.catalog.create(kind, value));
    } else if (saved.title !== value.title || saved.description !== value.description) {
      state.saved = await firstValueFrom(this.catalog.update(kind, saved.id, value));
    }
    try {
      if (state.saved && state.photo) {
        await firstValueFrom(
          this.photos.upload(this.site.itemSlots(state.saved.id)[0], state.photo),
        );
        state.photo = undefined;
        await firstValueFrom(this.site.loadPhotos());
      }
    } finally {
      await firstValueFrom(this.site.loadItems(kind));
    }
  }
}
