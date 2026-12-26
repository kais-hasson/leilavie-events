import { Component, inject } from '@angular/core';
import { EditableText } from '../../../../../../@shared/components/editable-text/component/editable-text';
import { SocialLinks } from '../../../../../../@shared/components/social-links/component/social-links';
import { SectionLinkDirective } from '../../../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../../../state/site.state';
import { menuItems } from '../../../../../../menu-items/menu-items';

@Component({
  imports: [EditableText, SectionLinkDirective, SocialLinks],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  readonly site = inject(SiteState);
  readonly menu = menuItems;
}
