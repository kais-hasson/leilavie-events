import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject } from '@angular/core';
import { wcagContrast } from 'culori';
import { FONTS, FONT_FILES } from '../config/content';
import { Palette, Theme } from '../config/themes';
import { ThemeState } from '../state/theme.state';

const THEME_STORAGE_KEY = 'leilavie-theme';
const DESIGN_STORAGE_KEY = 'leilavie-design';
/** The look of the last visit; the script in index.html puts it on before the app starts. */
const LOOK_STORAGE_KEY = 'leilavie-look';
const FONT_URL = (font: string) =>
  `https://fonts.googleapis.com/css2?family=${FONT_FILES[font]}&display=swap`;

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly state = inject(ThemeState);

  constructor() {
    this.state.chosen.set(this.read(THEME_STORAGE_KEY));
    try {
      // The design of the last visit, so its colors show before the API answers.
      this.state.design.set(JSON.parse(this.read(DESIGN_STORAGE_KEY) || '{}'));
    } catch {
      /* not readable: the API's answer replaces it */
    }
    this.applyTheme(this.state.current().theme);
    effect(() => this.applyTheme(this.state.current().theme));
  }

  setTheme(id: string): void {
    this.state.chosen.set(id);
    this.store(THEME_STORAGE_KEY, id);
  }

  /** The themes and choices saved by an admin. */
  setDesign(design: Record<string, string>): void {
    this.state.design.set(design);
    this.store(DESIGN_STORAGE_KEY, JSON.stringify(design));
  }

  private read(key: string): string {
    try {
      return (this.isBrowser && localStorage.getItem(key)) || '';
    } catch {
      /* localStorage unavailable (e.g. private mode) */
      return '';
    }
  }

  private store(key: string, value: string): void {
    try {
      if (this.isBrowser) {
        localStorage.setItem(key, value);
      }
    } catch {
      /* localStorage unavailable (e.g. private mode) */
    }
  }

  private applyTheme(theme: Theme): void {
    const root = this.document.documentElement;

    this.applyPalette(root, 'primary', theme.primary);
    this.applyPalette(root, 'secondary', theme.secondary);

    this.applyReadableColors(root, theme);
    root.style.setProperty('--app-background', theme.background);
    root.style.setProperty('--app-background-image', theme.backgroundImage);
    root.style.setProperty('--app-text', theme.text);
    root.style.setProperty('--app-button-text-color', theme.buttonTextColor);
    root.style.setProperty('--app-font-family', theme.fontFamily);
    root.style.setProperty('--app-font-family-header', theme.fontFamilyHeader);
    root.style.setProperty('--app-font-family-secondary', theme.fontFamilySecondary);
    root.style.setProperty('--app-font-size', theme.fontSize);
    root.style.setProperty('--app-header-font-size', theme.headerFontSize);
    this.loadFonts(theme);
  }

  /** Only the fonts of this theme, each once. */
  private loadFonts({ fontFamily, fontFamilyHeader, fontFamilySecondary }: Theme): void {
    if (!this.isBrowser) {
      return;
    }
    const used = [fontFamily, fontFamilyHeader, fontFamilySecondary].join();
    const urls = FONTS.filter((font) => used.includes(font)).map(FONT_URL);
    const loaded = [...this.document.querySelectorAll('link')].map((link) => link.href);
    for (const url of urls.filter((item) => !loaded.includes(item))) {
      const link = this.document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      this.document.head.append(link);
    }
    const css = this.document.documentElement.style.cssText;
    this.store(LOOK_STORAGE_KEY, JSON.stringify({ css, fonts: urls }));
  }

  /** Text shades of the theme that can be read on its background, light or dark. */
  private applyReadableColors(root: HTMLElement, { primary, secondary, ...theme }: Theme): void {
    const pick = (shades: string[], on: string, contrast: number) =>
      shades.find((shade) => wcagContrast(shade, on) >= contrast) ??
      shades.reduce((a, b) => (wcagContrast(a, on) > wcagContrast(b, on) ? a : b));
    const accent = pick(
      [
        secondary[500],
        secondary[600],
        secondary[700],
        secondary[300],
        secondary[200],
        secondary[100],
      ],
      theme.background,
      4.5,
    );
    root.style.setProperty('--app-heading', pick([primary[900], primary[50]], theme.background, 7));
    root.style.setProperty(
      '--app-body',
      pick([secondary[700], secondary[50]], theme.background, 7),
    );
    root.style.setProperty('--app-accent', accent);
    root.style.setProperty(
      '--app-on-accent',
      pick([theme.buttonTextColor, '#ffffff', secondary[950]], accent, 4.5),
    );
  }

  private applyPalette(root: HTMLElement, name: string, palette: Palette): void {
    Object.entries(palette).forEach(([shade, value]) => {
      root.style.setProperty(`--app-${name}-${shade}`, value);
    });
  }
}
