import { Component, inject } from '@angular/core';
import { PhotoAdd } from '../../../../../@shared/components/photo-add/component/photo-add';
import { PhotoCard } from '../../../../../@shared/components/photo-card/component/photo-card';
import { ManagePhotosState } from '../states/manage-photos.state';

@Component({
  imports: [PhotoAdd, PhotoCard],
  providers: [ManagePhotosState],
  selector: 'app-manage-photos',
  styleUrl: './manage-photos.scss',
  templateUrl: './manage-photos.html',
})
export class ManagePhotos {
  readonly state = inject(ManagePhotosState);
}
