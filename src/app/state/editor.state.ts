import { Injectable, signal } from '@angular/core';
import { TextKey } from '../config/content';
import { CatalogItem, CatalogKind } from '../models/models';

export type EditorRequest =
  | { type: 'texts'; keys: readonly TextKey[] }
  /** The contact icons. */
  | { type: 'links' }
  | { type: 'photos'; slots: readonly string[] | 'slider' }
  /** Without an item, a new one is added. */
  | { type: 'item'; kind: CatalogKind; item?: CatalogItem }
  /** An item's photos: everyone may look. */
  | { type: 'gallery'; kind: CatalogKind; id: string }
  | { type: 'remove'; kind: CatalogKind; item: CatalogItem };

/** What is being edited, on any page. `app-site-editor` shows the dialog for it. */
@Injectable({ providedIn: 'root' })
export class EditorState {
  readonly request = signal<EditorRequest | null>(null);

  open(request: EditorRequest): void {
    this.request.set(request);
  }

  close(): void {
    this.request.set(null);
  }
}
