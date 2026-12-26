import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ImageSliderAnimations } from '../../../../@shared/components/image-slider-animations/component/image-slider-animations';
import { LineIcon } from '../../../../@shared/components/line-icon/component/line-icon';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SectionLinkDirective } from '../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../state/site.state';
import { LeilavieHomeState } from '../states/leilavie-home.state';

@Component({
  imports: [
    EditButton,
    EditableText,
    ImageSliderAnimations,
    LineIcon,
    ScrollRevealDirective,
    SectionLinkDirective,
  ],
  providers: [LeilavieHomeState],
  selector: 'app-leilavie-home',
  styleUrl: './leilavie-home.scss',
  templateUrl: './leilavie-home.html',
})
export class LeilavieHome {
  readonly site = inject(SiteState);
  readonly state = inject(LeilavieHomeState);
}
