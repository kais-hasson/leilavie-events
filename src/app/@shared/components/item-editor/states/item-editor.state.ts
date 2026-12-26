import { Injectable, signal } from '@angular/core';
import { CatalogItem } from '../../../../models/models';
import { CatalogValue } from '../../../../services/catalog.service';

@Injectable()
export class ItemEditorState {
  readonly model = signal<CatalogValue>({ title: '', description: '' });
  readonly error = signal('');
  /** The item as the API has it; nothing until a new one is created. */
  saved?: CatalogItem;
  /** The photo chosen for it. */
  photo?: File;
}
