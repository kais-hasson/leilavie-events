import { Component, inject, input } from '@angular/core';
import { TextKey } from '../../../../config/content';
import { SiteState } from '../../../../state/site.state';
import { EditButton } from '../../edit-button/component/edit-button';

/** One of the site's texts, which admins can edit where it stands. */
@Component({
  imports: [EditButton],
  selector: 'app-text',
  styleUrl: './editable-text.scss',
  templateUrl: './editable-text.html',
  host: { class: 'edit-area inline-block max-w-full' },
})
export class EditableText {
  readonly site = inject(SiteState);
  readonly key = input.required<TextKey>();
}
