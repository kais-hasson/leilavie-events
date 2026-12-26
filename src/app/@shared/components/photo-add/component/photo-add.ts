import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { AuthState } from '../../../../state/auth.state';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';
import { PhotoCardService } from '../../photo-card/services/photo-card.service';
import { PhotoCardState } from '../../photo-card/states/photo-card.state';

/** The "+" card that adds a photo to the home slider. */
@Component({
  imports: [LineIcon],
  providers: [PhotoCardService, PhotoCardState],
  selector: 'app-photo-add',
  styleUrl: './photo-add.scss',
  templateUrl: './photo-add.html',
})
export class PhotoAdd {
  private readonly api = inject(PhotoCardService);
  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly state = inject(PhotoCardState);

  upload(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) {
      return;
    }
    const last = Number(this.site.sliderSlots().at(-1)?.split('-')[1]);
    this.state.busy.set(true);
    this.state.error.set('');
    this.api.upload(`hero-${last + 1}`, file).subscribe({
      next: () => this.state.busy.set(false),
      error: (error: HttpErrorResponse) => {
        this.state.busy.set(false);
        this.state.error.set(this.site.errorText(error));
      },
    });
  }
}
