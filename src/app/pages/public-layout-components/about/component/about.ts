import { Component, inject } from '@angular/core';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [EditButton, EditableText, ScrollRevealDirective],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  readonly site = inject(SiteState);
}
