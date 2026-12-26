import { DOCUMENT, afterNextRender, Component, effect, inject, untracked } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { SiteEditor } from './@shared/components/site-editor/component/site-editor';
import { Settings } from './pages/layouts/settings/component/settings';
import { SectionNavigation } from './services/section-navigation.service';
import { AuthState } from './state/auth.state';
import { EditorState } from './state/editor.state';
import { SettingsState } from './state/settings.state';
import { SiteState } from './state/site.state';
import { ThemeService } from './services/theme.service';

@Component({
  imports: [RouterOutlet, Settings, SiteEditor],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly themeService = inject(ThemeService);

  readonly settings = inject(SettingsState);
  readonly editor = inject(EditorState);

  constructor() {
    // Follows the address from the first page on.
    inject(SectionNavigation);
    const root = inject(DOCUMENT).documentElement;
    effect(() => root.classList.toggle('square', this.settings.corners() === 'square'));
    const site = inject(SiteState);
    const auth = inject(AuthState);
    const title = inject(Title);
    const theme = this.themeService;
    effect(() => {
      const design = site.design();
      if (design) {
        untracked(() => theme.setDesign(design));
      }
    });
    effect(() => title.setTitle(`${site.text('brand.name')} Events`));
    // In the browser only: prerendered pages carry the built-in content.
    afterNextRender(() => {
      site.load();
      auth.refresh().subscribe({ error: () => undefined });
    });
  }
}
