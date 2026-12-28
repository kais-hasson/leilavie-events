import { Component, inject } from '@angular/core';
import { EditorState } from '../../../../state/editor.state';
import { ItemEditor } from '../../item-editor/component/item-editor';
import { ItemGallery } from '../../item-gallery/component/item-gallery';
import { ItemRemover } from '../../item-remover/component/item-remover';
import { LinkEditor } from '../../link-editor/component/link-editor';
import { PhotoEditor } from '../../photo-editor/component/photo-editor';
import { TextEditor } from '../../text-editor/component/text-editor';

/** The dialog for whatever `EditorState` asks to edit. It is on every page (see app.html). */
@Component({
  imports: [ItemEditor, ItemGallery, ItemRemover, LinkEditor, PhotoEditor, TextEditor],
  selector: 'app-site-editor',
  styleUrl: './site-editor.scss',
  templateUrl: './site-editor.html',
})
export class SiteEditor {
  readonly editor = inject(EditorState);
}
