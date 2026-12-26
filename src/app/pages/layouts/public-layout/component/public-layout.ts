import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsState } from '../../../../state/settings.state';
import { Footer } from '../components/footer/component/footer';
import { Header } from '../components/header/component/header';
import { Sections } from '../components/sections/component/sections';

@Component({
  imports: [Footer, Header, RouterOutlet, Sections],
  selector: 'app-public-layout',
  styleUrl: './public-layout.scss',
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  readonly navigationMode = inject(SettingsState).navigationMode;
}
