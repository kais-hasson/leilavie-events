import { Component, booleanAttribute, computed, inject, input } from '@angular/core';
import { TextKey } from '../../../../config/content';
import { AuthState } from '../../../../state/auth.state';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';

/**
 * Edits texts or photos right on the page, for whoever may. Put it in an element with the class
 * `edit-area`; it appears when that element is hovered.
 */
@Component({
  imports: [LineIcon],
  selector: 'app-edit-button',
  styleUrl: './edit-button.scss',
  templateUrl: './edit-button.html',
  host: { class: 'contents' },
})
export class EditButton {
  private readonly auth = inject(AuthState);
  private readonly site = inject(SiteState);
  private readonly editor = inject(EditorState);
  readonly texts = input<readonly TextKey[]>([]);
  readonly slots = input<readonly string[]>([]);
  /** Edits the photos of the home slider, and adds more. */
  readonly slider = input(false, { transform: booleanAttribute });
  /** Edits the contact icons. */
  readonly links = input(false, { transform: booleanAttribute });
  readonly photos = computed(() => this.slider() || this.slots().length > 0);
  /** Where it sits in the edit area. */
  readonly place = input('-right-3 -top-5');
  readonly allowed = computed(() =>
    this.photos()
      ? this.auth.can('photos.update') || this.auth.can('photos.delete')
      : this.auth.can('content.update'),
  );
  readonly label = computed(() =>
    this.site.text(
      this.photos() ? 'manage.edit-photo' : this.links() ? 'links.edit' : 'manage.edit-text',
    ),
  );

  open(): void {
    if (this.photos()) {
      this.editor.open({ type: 'photos', slots: this.slider() ? 'slider' : this.slots() });
    } else if (this.links()) {
      this.editor.open({ type: 'links' });
    } else {
      this.editor.open({ type: 'texts', keys: this.texts() });
    }
  }
}
