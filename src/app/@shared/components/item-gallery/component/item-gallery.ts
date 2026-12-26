import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input } from '@angular/core';
import { CatalogKind } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { PhotoRetryDirective } from '../../../directives/photo-retry.directive';
import { SwipeDirective } from '../../../directives/swipe.directive';
import { LineIcon } from '../../line-icon/component/line-icon';
import { Modal } from '../../modal/component/modal';
import { ItemGalleryService } from '../services/item-gallery.service';
import { ItemGalleryState } from '../states/item-gallery.state';

/** The photos of a service or an offer. Whoever may can add, change and delete them here. */
@Component({
  imports: [LineIcon, Modal, PhotoRetryDirective, SwipeDirective],
  providers: [ItemGalleryService, ItemGalleryState],
  selector: 'app-item-gallery',
  styleUrl: './item-gallery.scss',
  templateUrl: './item-gallery.html',
  host: { '(keydown.arrowright)': 'state.move(1)', '(keydown.arrowleft)': 'state.move(-1)' },
})
export class ItemGallery implements OnInit {
  private readonly api = inject(ItemGalleryService);
  private readonly auth = inject(AuthState);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly state = inject(ItemGalleryState);
  readonly kind = input.required<CatalogKind>();
  readonly itemId = input.required<string>();
  readonly canUpdate = computed(() => this.auth.can('photos.update'));
  /** Built-in photos are not uploads, so there is nothing to delete. */
  readonly canDelete = computed(
    () => this.auth.can('photos.delete') && this.site.hasUpload(this.state.slot()),
  );

  ngOnInit(): void {
    this.state.target.set({ kind: this.kind(), id: this.itemId() });
  }

  add(event: Event): void {
    const files = this.take(event);
    if (files.length) {
      void this.run(async () => this.state.show(await this.api.add(this.itemId(), files)));
    }
  }

  change(event: Event): void {
    const [file] = this.take(event);
    if (file) {
      void this.run(() => this.api.change(this.state.slot(), file));
    }
  }

  remove(): void {
    void this.run(() => this.api.remove(this.state.slot()));
  }

  private take(event: Event): File[] {
    const input = event.target as HTMLInputElement;
    const files = [...(input.files ?? [])];
    // So the same file can be chosen again.
    input.value = '';
    return files;
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.state.busy.set(true);
    this.state.error.set('');
    try {
      await action();
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
    } finally {
      this.state.confirming.set(false);
      this.state.busy.set(false);
    }
  }
}
