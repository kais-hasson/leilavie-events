import { Component } from '@angular/core';
import { SectionSpyDirective } from '../../../../../../@shared/directives/section-spy.directive';
import { StudioHome } from '../../../../../studio-layout-components/studio-home/component/studio-home';
import { StudioOurServices } from '../../../../../studio-layout-components/studio-our-services/component/studio-our-services';
import { StudioOffers } from '../../../../../studio-layout-components/studio-offers/component/studio-offers';
import { StudioAppointment } from '../../../../../studio-layout-components/studio-appointment/component/studio-appointment';
import { StudioAbout } from '../../../../../studio-layout-components/studio-about/component/studio-about';
import { StudioContactUs } from '../../../../../studio-layout-components/studio-contact-us/component/studio-contact-us';

@Component({
  imports: [
    SectionSpyDirective,
    StudioAbout,
    StudioAppointment,
    StudioContactUs,
    StudioHome,
    StudioOffers,
    StudioOurServices,
  ],
  selector: 'app-studio-sections',
  styleUrl: './studio-sections.scss',
  templateUrl: './studio-sections.html',
})
export class StudioSections {}
