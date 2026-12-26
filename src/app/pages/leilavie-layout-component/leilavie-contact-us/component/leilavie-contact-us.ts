import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { SocialLinks } from '../../../../@shared/components/social-links/component/social-links';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [EditButton, EditableText, ScrollRevealDirective, SocialLinks],
  selector: 'app-leilavie-contact-us',
  styleUrl: './leilavie-contact-us.scss',
  templateUrl: './leilavie-contact-us.html',
})
export class LeilavieContactUs {
  readonly site = inject(SiteState);
}
