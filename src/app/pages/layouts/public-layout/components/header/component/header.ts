import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../../../@shared/components/edit-button/component/edit-button';
import { MenuDropdown } from '../../../../../../@shared/components/menu-dropdown/component/menu-dropdown';
import { SettingsButton } from '../../../../../../@shared/components/settings-button/component/settings-button';
import { SiteMenu } from '../../../../../../@shared/components/site-menu/component/site-menu';
import { SectionLinkDirective } from '../../../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../../../state/site.state';

@Component({
  imports: [EditButton, MenuDropdown, SectionLinkDirective, SettingsButton, SiteMenu],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly site = inject(SiteState);
}
