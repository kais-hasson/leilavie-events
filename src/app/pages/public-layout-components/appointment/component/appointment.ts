import { Component, inject } from '@angular/core';
import { AppointmentCalendar } from '../../../../@shared/components/appointment-calendar/component/appointment-calendar';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [AppointmentCalendar, EditButton, EditableText, ScrollRevealDirective],
  selector: 'app-appointment',
  styleUrl: './appointment.scss',
  templateUrl: './appointment.html',
})
export class Appointment {
  readonly site = inject(SiteState);
}
