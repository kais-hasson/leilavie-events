import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ImageSliderAnimations } from '../../../../@shared/components/image-slider-animations/component/image-slider-animations';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SectionLinkDirective } from '../../../../@shared/directives/section-link.directive';
import { SiteState } from '../../../../state/site.state';
import { HomeState } from '../states/home.state';

@Component({
  imports: [
    EditButton,
    EditableText,
    ImageSliderAnimations,
    ScrollRevealDirective,
    SectionLinkDirective,
  ],
  providers: [HomeState],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly site = inject(SiteState);
  readonly state = inject(HomeState);
}
