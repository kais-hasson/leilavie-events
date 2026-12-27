import {
  DOCUMENT,
  afterNextRender,
  Component,
  Injector,
  effect,
  inject,
  untracked,
} from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter, finalize, take } from 'rxjs';
import { CookieBanner } from './@shared/components/cookie-banner/component/cookie-banner';
import { SiteEditor } from './@shared/components/site-editor/component/site-editor';
import { Settings } from './pages/layouts/settings/component/settings';
import { VisitsService } from './services/visits.service';
import { SeoService } from './services/seo.service';
import { SectionNavigation } from './services/section-navigation.service';
import { AuthState } from './state/auth.state';
import { EditorState } from './state/editor.state';
import { SettingsState } from './state/settings.state';
import { SiteState } from './state/site.state';
import { ThemeService } from './services/theme.service';

@Component({
  imports: [CookieBanner, RouterOutlet, Settings, SiteEditor],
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
    inject(SeoService);
    const document = inject(DOCUMENT);
    const root = document.documentElement;
    effect(() => root.classList.toggle('square', this.settings.corners() === 'square'));
    // Set by index.html while the visitor's own layout is on its way.
    const injector = inject(Injector);
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        take(1),
      )
      .subscribe(() => afterNextRender(() => root.classList.remove('app-wait'), { injector }));
    // The logo loader of index.html, while a page is on its way. A ready-made page stays in view.
    let readyMade = !!document.querySelector('app-root[ng-server-context]');
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        root.classList.toggle('app-loading', !readyMade);
        readyMade = false;
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        root.classList.remove('app-loading');
      }
    });
    const site = inject(SiteState);
    const auth = inject(AuthState);
    const visits = inject(VisitsService);
    const theme = this.themeService;
    effect(() => {
      const design = site.design();
      if (design) {
        untracked(() => theme.setDesign(design));
      }
    });
    // In the browser only: prerendered pages carry the built-in content.
    afterNextRender(() => {
      site.load();
      // Staff are not visitors, so it waits to know who this is.
      auth
        .refresh()
        .pipe(
          finalize(() => {
            if (!auth.isStaff()) {
              visits.count();
            }
          }),
        )
        .subscribe({ error: () => undefined });
    });
  }
}
