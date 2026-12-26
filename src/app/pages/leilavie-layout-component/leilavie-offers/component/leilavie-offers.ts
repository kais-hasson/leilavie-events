import { Component } from '@angular/core';
import { CatalogCards } from '../../../../@shared/components/catalog-cards/component/catalog-cards';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';

@Component({
  imports: [CatalogCards, EditableText, ScrollRevealDirective],
  selector: 'app-leilavie-offers',
  styleUrl: './leilavie-offers.scss',
  templateUrl: './leilavie-offers.html',
})
export class LeilavieOffers {}
