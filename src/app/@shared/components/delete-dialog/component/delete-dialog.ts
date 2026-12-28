import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { SiteState } from '../../../../state/site.state';
import { Modal } from '../../modal/component/modal';

/** Asks before something is deleted, and shows it when that fails. */
@Component({
  imports: [Modal],
  selector: 'app-delete-dialog',
  styleUrl: './delete-dialog.scss',
  templateUrl: './delete-dialog.html',
})
export class DeleteDialog {
  readonly site = inject(SiteState);
  /** What is deleted. */
  readonly name = input.required<string>();
  /** What goes with it. */
  readonly warning = input.required<string>();
  readonly request = input.required<Observable<unknown>>();
  readonly closed = output<void>();
  readonly deleted = output<void>();
  readonly busy = signal(false);
  readonly error = signal('');

  remove(): void {
    this.busy.set(true);
    this.error.set('');
    this.request().subscribe({
      next: () => this.deleted.emit(),
      error: (error: HttpErrorResponse) => {
        this.busy.set(false);
        this.error.set(this.site.errorText(error));
      },
    });
  }
}
