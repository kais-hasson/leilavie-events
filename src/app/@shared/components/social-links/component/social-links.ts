import { Component, computed, inject } from '@angular/core';
import { SiteState } from '../../../../state/site.state';
import { EditButton } from '../../edit-button/component/edit-button';
import { Icon } from '../../icon/component/icon';

const NAMES = ['instagram', 'whatsapp', 'facebook'] as const;

@Component({
  imports: [EditButton, Icon],
  selector: 'app-social-links',
  styleUrl: './social-links.scss',
  templateUrl: './social-links.html',
})
export class SocialLinks {
  private readonly site = inject(SiteState);
  readonly keys = NAMES.map((name) => `contact.${name}` as const);
  /** Without the ones that have no address yet ("#"). */
  readonly links = computed(() =>
    NAMES.map((name) => ({ name, url: this.site.text(`contact.${name}`) })).filter(
      ({ url }) => url !== '#',
    ),
  );
}
