import { Component } from '@angular/core';
import { SectionSpyDirective } from '../../../../../../@shared/directives/section-spy.directive';
import { About } from '../../../../../public-layout-components/about/component/about';
import { Appointment } from '../../../../../public-layout-components/appointment/component/appointment';
import { ContactUs } from '../../../../../public-layout-components/contact-us/component/contact-us';
import { Home } from '../../../../../public-layout-components/home/component/home';
import { Offers } from '../../../../../public-layout-components/offers/component/offers';
import { OurServices } from '../../../../../public-layout-components/our-services/component/our-services';

@Component({
  imports: [About, Appointment, ContactUs, Home, Offers, OurServices, SectionSpyDirective],
  selector: 'app-sections',
  styleUrl: './sections.scss',
  templateUrl: './sections.html',
})
export class Sections {}
