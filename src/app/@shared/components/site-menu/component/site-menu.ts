import { Component, booleanAttribute, inject, input } from '@angular/core';
import { menuItems } from '../../../../menu-items/menu-items';
import { SettingsState } from '../../../../state/settings.state';
import { SiteState } from '../../../../state/site.state';
import { SectionLinkDirective } from '../../../directives/section-link.directive';
import { LineIcon } from '../../line-icon/component/line-icon';

/** The site's menu: in a row, or `vertical` with icons for a dropdown. */
@Component({
  imports: [LineIcon, SectionLinkDirective],
  selector: 'app-site-menu',
  styleUrl: './site-menu.scss',
  templateUrl: './site-menu.html',
})
export class SiteMenu {
  readonly site = inject(SiteState);
  readonly current = inject(SettingsState).currentSection;
  readonly items = input(menuItems);
  readonly vertical = input(false, { transform: booleanAttribute });
}
