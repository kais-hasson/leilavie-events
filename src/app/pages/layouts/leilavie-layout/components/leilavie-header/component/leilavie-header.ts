import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../../../@shared/components/edit-button/component/edit-button';
import { MenuDropdown } from '../../../../../../@shared/components/menu-dropdown/component/menu-dropdown';
import { SettingsButton } from '../../../../../../@shared/components/settings-button/component/settings-button';
import { SiteMenu } from '../../../../../../@shared/components/site-menu/component/site-menu';
import { SectionLinkDirective } from '../../../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../../../state/site.state';
import { menuItems } from '../../../../../../menu-items/menu-items';

@Component({
  imports: [EditButton, MenuDropdown, SectionLinkDirective, SettingsButton, SiteMenu],
  selector: 'app-leilavie-header',
  styleUrl: './leilavie-header.scss',
  templateUrl: './leilavie-header.html',
})
export class LeilavieHeader {
  readonly site = inject(SiteState);
  readonly leftItems = menuItems.slice(0, 3);
  readonly rightItems = menuItems.slice(3);
}
