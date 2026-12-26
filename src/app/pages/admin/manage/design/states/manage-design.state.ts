import { Injectable, inject, signal } from '@angular/core';
import { FONTS } from '../../../../../config/content';
import { SavedTheme, ThemeOption } from '../../../../../config/themes';
import { ThemeState } from '../../../../../state/theme.state';

const fontOf = (family: string) => FONTS.find((font) => family.includes(font)) ?? FONTS[0];

@Injectable()
export class ManageDesignState {
  private readonly theme = inject(ThemeState).current().theme;
  /** A new theme starts from the one in use. */
  readonly model = signal<SavedTheme>({
    name: '',
    primary: this.theme.primary[500].toLowerCase(),
    secondary: this.theme.secondary[500].toLowerCase(),
    background: this.theme.background.toLowerCase(),
    fontBody: fontOf(this.theme.fontFamily),
    fontHeading: fontOf(this.theme.fontFamilyHeader),
  });
  readonly deleting = signal<ThemeOption | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly status = signal('');
}
