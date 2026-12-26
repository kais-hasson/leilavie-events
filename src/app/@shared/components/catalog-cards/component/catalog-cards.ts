import { Component, computed, inject, input } from '@angular/core';
import { CatalogKind } from '../../../../models/models';
import { AuthState } from '../../../../state/auth.state';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { PhotoRetryDirective } from '../../../directives/photo-retry.directive';
import { ScrollRevealDirective } from '../../../directives/scroll-reveal.directive';
import { SectionLinkDirective } from '../../../directives/section-link.directive';
import { LineIcon } from '../../line-icon/component/line-icon';

/** The services or offers as cards; whoever may can add, edit and delete them here. */
@Component({
  imports: [LineIcon, PhotoRetryDirective, ScrollRevealDirective, SectionLinkDirective],
  selector: 'app-catalog-cards',
  styleUrl: './catalog-cards.scss',
  templateUrl: './catalog-cards.html',
})
export class CatalogCards {
  readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly editor = inject(EditorState);
  readonly kind = input.required<CatalogKind>();
  readonly canCreate = computed(() => this.auth.can(`${this.kind()}.create`));
  readonly canUpdate = computed(() => this.auth.can(`${this.kind()}.update`));
  readonly canDelete = computed(() => this.auth.can(`${this.kind()}.delete`));
}
