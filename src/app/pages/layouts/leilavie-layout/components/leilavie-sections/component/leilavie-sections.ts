import { Component } from '@angular/core';
import { SectionSpyDirective } from '../../../../../../@shared/directives/section-spy.directive';
import { LeilavieAbout } from '../../../../../leilavie-layout-component/leilavie-about/component/leilavie-about';
import { LeilavieAppointment } from '../../../../../leilavie-layout-component/leilavie-appointment/component/leilavie-appointment';
import { LeilavieContactUs } from '../../../../../leilavie-layout-component/leilavie-contact-us/component/leilavie-contact-us';
import { LeilavieHome } from '../../../../../leilavie-layout-component/leilavie-home/component/leilavie-home';
import { LeilavieOffers } from '../../../../../leilavie-layout-component/leilavie-offers/component/leilavie-offers';
import { LeilavieOurServices } from '../../../../../leilavie-layout-component/leilavie-our-services/component/leilavie-our-services';

@Component({
  imports: [
    LeilavieAbout,
    LeilavieAppointment,
    LeilavieContactUs,
    LeilavieHome,
    LeilavieOffers,
    LeilavieOurServices,
    SectionSpyDirective,
  ],
  selector: 'app-leilavie-sections',
  styleUrl: './leilavie-sections.scss',
  templateUrl: './leilavie-sections.html',
})
export class LeilavieSections {}
