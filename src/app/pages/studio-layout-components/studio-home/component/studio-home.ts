import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { LineIcon } from '../../../../@shared/components/line-icon/component/line-icon';
import { PhotoRetryDirective } from '../../../../@shared/directives/photo-retry.directive';
import { SectionLinkDirective } from '../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [EditButton, EditableText, LineIcon, PhotoRetryDirective, SectionLinkDirective],
  selector: 'app-studio-home',
  styleUrl: './studio-home.scss',
  templateUrl: './studio-home.html',
})
export class StudioHome {
  readonly site = inject(SiteState);
}
