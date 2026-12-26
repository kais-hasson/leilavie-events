import { Injectable, signal } from '@angular/core';
import { TextEditorModel } from '../forms/text-editor.form';

@Injectable()
export class TextEditorState {
  readonly model = signal<TextEditorModel>({ fields: [] });
  readonly error = signal('');
}
