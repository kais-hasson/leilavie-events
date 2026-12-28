import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { LINKS_KEY, LINK_ICONS, LinkIcon, MAX_LINKS } from '../../../../config/contact-links';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { Icon } from '../../icon/component/icon';
import { LineIcon } from '../../line-icon/component/line-icon';
import { Modal } from '../../modal/component/modal';
import { TextEditorService } from '../../text-editor/services/text-editor.service';
import { LinkEditorModel, linkEditorForm } from '../forms/link-editor.form';

/** Adds, changes and removes the contact icons. */
@Component({
  imports: [FormField, FormRoot, Icon, LineIcon, Modal],
  providers: [TextEditorService],
  selector: 'app-link-editor',
  styleUrl: './link-editor.scss',
  templateUrl: './link-editor.html',
})
export class LinkEditor {
  private readonly api = inject(TextEditorService);
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly icons = Object.entries(LINK_ICONS) as [LinkIcon, string][];
  readonly max = MAX_LINKS;
  readonly model = signal<LinkEditorModel>({
    links: this.site.contactLinks().map((link) => ({ ...link })),
  });
  readonly error = signal('');
  readonly form = linkEditorForm(this.model, () => this.save());

  add(): void {
    this.model.update(({ links }) => ({ links: [...links, { icon: 'website', address: '' }] }));
  }

  remove(index: number): void {
    this.model.update(({ links }) => ({ links: links.filter((_, i) => i !== index) }));
  }

  private async save(): Promise<void> {
    const links = this.model().links.map(({ icon, address }) => ({
      icon,
      address: address.trim(),
    }));
    this.error.set('');
    try {
      await firstValueFrom(this.api.save({ [LINKS_KEY]: JSON.stringify(links) }));
      this.editor.close();
    } catch (error) {
      this.error.set(this.site.errorText(error as HttpErrorResponse));
    }
  }
}
