import { Injectable, inject } from '@angular/core';
import { switchMap } from 'rxjs';
import { PhotosService } from '../../../../services/photos.service';
import { SiteState } from '../../../../state/site.state';

/** Changes a photo, then reloads so the whole site shows it. */
@Injectable()
export class PhotoCardService {
  private readonly photos = inject(PhotosService);
  private readonly site = inject(SiteState);

  upload(slot: string, file: File) {
    return this.photos.upload(slot, file).pipe(switchMap(() => this.site.loadPhotos()));
  }

  remove(slot: string) {
    return this.photos.remove(slot).pipe(switchMap(() => this.site.loadPhotos()));
  }
}
