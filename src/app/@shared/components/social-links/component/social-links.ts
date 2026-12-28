import { Component, computed, inject } from '@angular/core';
import { LINK_ICONS } from '../../../../config/contact-links';
import { SiteState } from '../../../../state/site.state';
import { linkAddress } from '../../../../utils/link-address';
import { EditButton } from '../../edit-button/component/edit-button';
import { Icon } from '../../icon/component/icon';

/** The contact icons: Instagram, email and whatever else was added. */
@Component({
  imports: [EditButton, Icon],
  selector: 'app-social-links',
  styleUrl: './social-links.scss',
  templateUrl: './social-links.html',
})
export class SocialLinks {
  private readonly site = inject(SiteState);
  /** Without the ones that have no address yet. */
  readonly links = computed(() =>
    this.site.contactLinks().flatMap(({ icon, address }) => {
      const url = linkAddress(address);
      return url ? [{ icon, url, name: LINK_ICONS[icon], web: url.startsWith('http') }] : [];
    }),
  );
}
