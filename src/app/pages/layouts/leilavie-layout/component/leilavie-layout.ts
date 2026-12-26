import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsState } from '../../../../state/settings.state';
import { LeilavieFooter } from '../components/leilavie-footer/component/leilavie-footer';
import { LeilavieHeader } from '../components/leilavie-header/component/leilavie-header';
import { LeilavieSections } from '../components/leilavie-sections/component/leilavie-sections';

@Component({
  imports: [LeilavieFooter, LeilavieHeader, LeilavieSections, RouterOutlet],
  selector: 'app-leilavie-layout',
  styleUrl: './leilavie-layout.scss',
  templateUrl: './leilavie-layout.html',
})
export class LeilavieLayout {
  readonly navigationMode = inject(SettingsState).navigationMode;
}
