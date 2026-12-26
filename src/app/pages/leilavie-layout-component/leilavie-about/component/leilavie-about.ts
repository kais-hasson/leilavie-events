import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SectionLinkDirective } from '../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [EditButton, EditableText, ScrollRevealDirective, SectionLinkDirective],
  selector: 'app-leilavie-about',
  styleUrl: './leilavie-about.scss',
  templateUrl: './leilavie-about.html',
})
export class LeilavieAbout {
  readonly site = inject(SiteState);
}
