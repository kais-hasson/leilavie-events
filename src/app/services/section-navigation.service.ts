import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal, untracked } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { menuItems } from '../menu-items/menu-items';
import { SettingsState } from '../state/settings.state';

/**
 * Moves between the parts of the site. A part is a page, or a section to scroll to when the site
 * is a single page; its address is the same in both.
 */
@Injectable({ providedIn: 'root' })
export class SectionNavigation {
  private readonly router = inject(Router);
  private readonly settings = inject(SettingsState);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  /** Until then the page is scrolling to a chosen section, past others. */
  private scrollingUntil = 0;

  constructor() {
    let back = false;
    const started = signal(false);
    let shown = '';
    // The visitor chose another layout or pages style, or the API brought the admin's choice.
    effect(() => {
      const look = `${this.settings.layout()} ${this.settings.navigationMode()}`;
      if (started() && look !== shown) {
        shown = look;
        untracked(() => void this.refresh());
      }
    });
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        // The look that the routes are matched with.
        shown = untracked(() => `${this.settings.layout()} ${this.settings.navigationMode()}`);
        back = event.navigationTrigger === 'popstate';
      } else if (event instanceof NavigationEnd) {
        started.set(this.isBrowser);
        this.arrived(back, event.id === 1);
      }
    });
  }

  /** The part of the site on screen, or null on other pages such as Manage. */
  current(): string | null {
    const [path, fragment] = this.router.url.split('?')[0].slice(1).split('#');
    const id = path || fragment || 'home';
    return menuItems.some((item) => item.id === id) ? id : null;
  }

  async go(id: string): Promise<void> {
    this.settings.setCurrentSection(id);
    this.scrollingUntil = Date.now() + 1000;
    await this.router.navigateByUrl(`/${id}`);
    this.scrollTo(id);
  }

  /** Shows the same part again after the layout or the pages style changed. */
  private async refresh(): Promise<void> {
    if (this.current()) {
      const id = this.settings.currentSection();
      this.scrollingUntil = Date.now() + 1000;
      await this.router.navigateByUrl(`/${id}`, {
        onSameUrlNavigation: 'reload',
        replaceUrl: true,
      });
      setTimeout(() => this.scrollTo(id, 'instant'));
    }
  }

  scrollTo(id: string, behavior: ScrollBehavior = 'auto'): void {
    if (this.settings.navigationMode() === 'single-page') {
      this.document.getElementById(id)?.scrollIntoView({ behavior });
    }
  }

  /**
   * Starts at a section and stays there while photos and offers load above it, until the visitor
   * does something. Returns what stops it.
   */
  startAt(id: string, sections: HTMLElement): () => void {
    const until = Date.now() + 5000;
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const observer = new ResizeObserver(() => {
      if (Date.now() > until) {
        stop();
      } else {
        this.scrollingUntil = Date.now() + 300;
        this.scrollTo(id, 'instant');
      }
    });
    const stop = () => {
      observer.disconnect();
      inputs.forEach((name) => this.document.removeEventListener(name, stop, true));
    };
    inputs.forEach((name) =>
      this.document.addEventListener(name, stop, { capture: true, passive: true }),
    );
    // Also calls back at once, for the first scroll.
    observer.observe(sections);
    return stop;
  }

  /** The visitor scrolled to a section. */
  scrolledTo(id: string): void {
    if (Date.now() < this.scrollingUntil) {
      return;
    }
    this.settings.setCurrentSection(id);
    // Never interrupts a page that is being opened.
    if (this.current() !== id && !this.router.currentNavigation()) {
      void this.router.navigateByUrl(`/${id}`, { replaceUrl: true });
    }
  }

  private arrived(back: boolean, first: boolean): void {
    const id = this.current();
    if (id) {
      this.settings.setCurrentSection(id);
    }
    if (!this.isBrowser || first) {
      return;
    }
    if (id && this.settings.navigationMode() === 'single-page') {
      if (back) {
        this.scrollTo(id);
      }
    } else if (!back) {
      this.document.defaultView?.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
}
