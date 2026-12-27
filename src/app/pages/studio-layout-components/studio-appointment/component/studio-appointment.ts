import { Component, inject } from '@angular/core';
import { AppointmentCalendar } from '../../../../@shared/components/appointment-calendar/component/appointment-calendar';
import { EditButton } from '../../../../@shared/components/edit-button/component/edit-button';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { ScrollRevealDirective } from '../../../../@shared/directives/scroll-reveal.directive';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [AppointmentCalendar, EditButton, EditableText, ScrollRevealDirective],
  selector: 'app-studio-appointment',
  styleUrl: './studio-appointment.scss',
  templateUrl: './studio-appointment.html',
})
export class StudioAppointment {
  readonly site = inject(SiteState);
}
