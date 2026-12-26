import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { TEXTS, TextKey } from '../../../../config/content';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { Modal } from '../../modal/component/modal';
import { textEditorForm } from '../forms/text-editor.form';
import { TextEditorService } from '../services/text-editor.service';
import { TextEditorState } from '../states/text-editor.state';

@Component({
  imports: [FormField, FormRoot, Modal],
  providers: [TextEditorService, TextEditorState],
  selector: 'app-text-editor',
  styleUrl: './text-editor.scss',
  templateUrl: './text-editor.html',
})
export class TextEditor implements OnInit {
  private readonly api = inject(TextEditorService);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly state = inject(TextEditorState);
  readonly keys = input.required<readonly TextKey[]>();
  readonly form = textEditorForm(this.state.model, () => this.save());

  ngOnInit(): void {
    this.state.model.set({
      fields: this.keys().map((key) => {
        const [label, original] = TEXTS[key];
        const value = this.site.text(key);
        return { key, label, value, long: value.length > 60 || (original + value).includes('\n') };
      }),
    });
  }

  private async save(): Promise<void> {
    const changed = this.state
      .model()
      .fields.filter(({ key, value }) => value !== this.site.text(key))
      .map(({ key, value }) => [key, value]);
    this.state.error.set('');
    try {
      if (changed.length) {
        await firstValueFrom(this.api.save(Object.fromEntries(changed)));
      }
      this.editor.close();
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
    }
  }
}
