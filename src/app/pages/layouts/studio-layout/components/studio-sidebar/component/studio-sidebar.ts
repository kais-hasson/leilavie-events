import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../../../@shared/components/edit-button/component/edit-button';
import { MenuDropdown } from '../../../../../../@shared/components/menu-dropdown/component/menu-dropdown';
import { SectionLinkDirective } from '../../../../../../@shared/directives/section-link.directive';
import { SettingsButton } from '../../../../../../@shared/components/settings-button/component/settings-button';
import { SiteMenu } from '../../../../../../@shared/components/site-menu/component/site-menu';
import { SocialLinks } from '../../../../../../@shared/components/social-links/component/social-links';
import { SiteState } from '../../../../../../state/site.state';

/** The menu down the side of a wide screen, or along the top of a phone. */
@Component({
  imports: [EditButton, MenuDropdown, SectionLinkDirective, SettingsButton, SiteMenu, SocialLinks],
  selector: 'app-studio-sidebar',
  styleUrl: './studio-sidebar.scss',
  templateUrl: './studio-sidebar.html',
})
export class StudioSidebar {
  readonly site = inject(SiteState);
}
