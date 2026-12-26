import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthState } from '../../../../state/auth.state';
import { SiteState } from '../../../../state/site.state';
import { PhotoRetryDirective } from '../../../directives/photo-retry.directive';
import { LineIcon } from '../../line-icon/component/line-icon';
import { PhotoCardService } from '../services/photo-card.service';
import { PhotoCardState } from '../states/photo-card.state';

/** One replaceable photo, with its buttons. */
@Component({
  imports: [LineIcon, PhotoRetryDirective],
  providers: [PhotoCardService, PhotoCardState],
  selector: 'app-photo-card',
  styleUrl: './photo-card.scss',
  templateUrl: './photo-card.html',
})
export class PhotoCard {
  private readonly api = inject(PhotoCardService);
  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly state = inject(PhotoCardState);
  readonly slot = input.required<string>();
  readonly label = input('');

  upload(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) {
      this.run(this.api.upload(this.slot(), file));
    }
  }

  restore(): void {
    this.run(this.api.remove(this.slot()));
  }

  private run(request: Observable<unknown>): void {
    this.state.busy.set(true);
    this.state.error.set('');
    request.subscribe({
      next: () => this.state.busy.set(false),
      error: (error: HttpErrorResponse) => {
        this.state.busy.set(false);
        this.state.error.set(this.site.errorText(error));
      },
    });
  }
}
