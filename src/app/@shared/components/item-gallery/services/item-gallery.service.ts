import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PhotosService } from '../../../../services/photos.service';
import { SiteState } from '../../../../state/site.state';

@Injectable()
export class ItemGalleryService {
  private readonly photos = inject(PhotosService);
  private readonly site = inject(SiteState);

  /** Adds photos after the others. Returns the place of the last one. */
  async add(id: string, files: File[]): Promise<string> {
    const first = `item-${id}`;
    let slot = first;
    try {
      for (const file of files) {
        // The time keeps the photos in the order they were added.
        slot = this.site.hasUpload(first) || slot !== first ? `${first}-${Date.now()}` : first;
        await firstValueFrom(this.photos.upload(slot, file));
        if (slot === first) {
          await firstValueFrom(this.site.loadPhotos());
        }
      }
    } finally {
      // Also after a failure, for the ones that were added.
      await firstValueFrom(this.site.loadPhotos());
    }
    return slot;
  }

  async change(slot: string, file: File): Promise<void> {
    await firstValueFrom(this.photos.upload(slot, file));
    await firstValueFrom(this.site.loadPhotos());
  }

  async remove(slot: string): Promise<void> {
    await firstValueFrom(this.photos.remove(slot));
    await firstValueFrom(this.site.loadPhotos());
  }
}
