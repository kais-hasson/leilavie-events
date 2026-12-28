import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, output, signal } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { MAX_TAXES, TAXES_KEY } from '../../../../config/taxes';
import { SiteState } from '../../../../state/site.state';
import { LineIcon } from '../../line-icon/component/line-icon';
import { Modal } from '../../modal/component/modal';
import { TextEditorService } from '../../text-editor/services/text-editor.service';
import { TaxEditorModel, taxEditorForm } from '../forms/tax-editor.form';

/** Adds, changes and removes the taxes. It opens with an empty line for a new one. */
@Component({
  imports: [FormField, FormRoot, LineIcon, Modal],
  providers: [TextEditorService],
  selector: 'app-tax-editor',
  styleUrl: './tax-editor.scss',
  templateUrl: './tax-editor.html',
})
export class TaxEditor {
  private readonly api = inject(TextEditorService);
  readonly site = inject(SiteState);
  readonly closed = output<void>();
  readonly saved = output<void>();
  readonly max = MAX_TAXES;
  readonly model = signal<TaxEditorModel>({
    taxes: [...this.site.taxes().map((tax) => ({ ...tax })), { name: '', percent: null }].slice(
      0,
      MAX_TAXES,
    ),
  });
  readonly error = signal('');
  readonly form = taxEditorForm(this.model, () => this.save());

  add(): void {
    this.model.update(({ taxes }) => ({ taxes: [...taxes, { name: '', percent: null }] }));
  }

  remove(index: number): void {
    this.model.update(({ taxes }) => ({ taxes: taxes.filter((_, i) => i !== index) }));
  }

  private async save(): Promise<void> {
    const taxes = this.model()
      .taxes.map(({ name, percent }) => ({ name: name.trim(), percent }))
      .filter(({ name, percent }) => name || percent !== null);
    this.error.set('');
    try {
      await firstValueFrom(this.api.save({ [TAXES_KEY]: JSON.stringify(taxes) }));
      this.saved.emit();
    } catch (error) {
      this.error.set(this.site.errorText(error as HttpErrorResponse));
    }
  }
}
