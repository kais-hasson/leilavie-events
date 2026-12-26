import { Component } from '@angular/core';
import { CatalogCards } from '../../../../@shared/components/catalog-cards/component/catalog-cards';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';

@Component({
  imports: [CatalogCards, EditableText, ScrollRevealDirective],
  selector: 'app-offers',
  styleUrl: './offers.scss',
  templateUrl: './offers.html',
})
export class Offers {}
