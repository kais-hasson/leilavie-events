import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { SocialLinks } from '../../../../@shared/components/social-links/component/social-links';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [EditButton, EditableText, SocialLinks],
  selector: 'app-studio-contact-us',
  styleUrl: './studio-contact-us.scss',
  templateUrl: './studio-contact-us.html',
})
export class StudioContactUs {
  readonly site = inject(SiteState);
}
