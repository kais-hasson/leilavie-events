import { Component, inject } from '@angular/core';
import { EditableText } from '../../../../@shared/components/editable-text/component/editable-text';
import { PolicyLinks } from '../../../../@shared/components/policy-links/component/policy-links';
import { RouterOutlet } from '@angular/router';
import { StudioSections } from '../components/studio-sections/component/studio-sections';
import { StudioSidebar } from '../components/studio-sidebar/component/studio-sidebar';
import { SettingsState } from '../../../../state/settings.state';

/** A menu down the side, and pages made of large tiles. */
@Component({
  imports: [EditableText, PolicyLinks, RouterOutlet, StudioSections, StudioSidebar],
  selector: 'app-studio-layout',
  styleUrl: './studio-layout.scss',
  templateUrl: './studio-layout.html',
})
export class StudioLayout {
  readonly navigationMode = inject(SettingsState).navigationMode;
}
