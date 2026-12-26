import { clampGamut, converter, formatHex } from 'culori';

export type Palette = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

export type Theme = {
  primary: Palette;
  secondary: Palette;
  background: string;
  backgroundImage: string;
  text: string;
  surface?: string;
  error?: string;
  onPrimary?: string;
  onSecondary?: string;
  onBackground?: string;
  onSurface?: string;
  onError?: string;
  buttonTextColor: string;
  fontFamily: string;
  fontFamilyHeader: string;
  fontFamilySecondary: string;
  fontSize: string;
  headerFontSize: string;
};

export function generatePalette(color: string): Palette {
  const toOklch = converter('oklch');
  const oklch = toOklch(color);

  if (!oklch) {
    throw new Error(`Invalid color: ${color}`);
  }

  const gamutClamp = clampGamut('rgb');

  const chroma = Number(oklch.c);
  const hue = Number(oklch.h ?? 0); /* white, gray and black have no hue */
  const baseLightness = Number(oklch.l);

  const createShade = (lightness: number): string => {
    const result =
      formatHex(
        gamutClamp({
          mode: 'oklch',
          l: lightness,
          c: chroma,
          h: hue,
        }),
      ) ?? color;
    return result;
  };

  return {
    50: createShade(0.97),
    100: createShade(0.93),
    200: createShade(0.87),
    300: createShade(0.75),
    400: createShade(0.62),
    500: createShade(baseLightness),
    600: createShade(0.42),
    700: createShade(0.35),
    800: createShade(0.28),
    900: createShade(0.21),
    950: createShade(0.15),
  };
}

/** The built-in themes. Each is worked out only when it is shown. */
export const themes: Record<string, () => Theme> = {
  default: () => ({
    primary: generatePalette('#FDD7E4'),
    secondary: generatePalette('#6B5282'),
    background: '#FFF9FA',
    text: '#6B5282',
    buttonTextColor: '#FFF9FA',
    fontFamily: '"Bodoni Moda", serif',
    backgroundImage: 'url(../../../../assets/images/background.jpg)',
    fontFamilyHeader: '"Bodoni Moda", serif',
    fontFamilySecondary: '"Great Vibes", cursive',
    fontSize: '16px',
    headerFontSize: '24px',
  }),
  second: () => ({
    primary: generatePalette('#7A8B7B'),
    secondary: generatePalette('#6B5282'),
    background: '#FFF9FA',
    text: '#FAFAFA',
    backgroundImage: 'url(../../../../assets/images/background.jpg)',
    buttonTextColor: '#FAFAFA',
    fontFamily: 'Poppins',
    fontFamilyHeader: 'Poppins',
    fontFamilySecondary: 'Poppins',
    fontSize: '16px',
    headerFontSize: '24px',
  }),
  third: () => ({
    primary: generatePalette('#FFF9FA'),
    secondary: generatePalette('#7A8B7B'),
    background: '#6B5282',
    text: '#6B5282',
    backgroundImage: 'url(../../../../assets/images/background.jpg)',
    buttonTextColor: '#6B5282',
    fontFamily: 'Great Vibes',
    fontFamilyHeader: 'Great Vibes',
    fontFamilySecondary: 'Great Vibes',
    fontSize: '16px',
    headerFontSize: '24px',
  }),
  fourth: () => ({
    primary: generatePalette('#6B5282'),
    secondary: generatePalette('#7A8B7B'),
    background: '#FAFAFA',
    text: '#FAFAFA',
    fontFamily: 'Montserrat',
    backgroundImage: 'url(../../../../assets/images/background.jpg)',
    fontFamilyHeader: 'Montserrat',
    fontFamilySecondary: 'Montserrat',
    buttonTextColor: '#FAFAFA',
    fontSize: '16px',
    headerFontSize: '24px',
  }),
};

/** A theme made in Manage > Design. It is saved as the text `design.theme.<id>`. */
export interface SavedTheme {
  name: string;
  primary: string;
  secondary: string;
  background: string;
  fontBody: string;
  fontHeading: string;
}

export interface ThemeOption {
  id: string;
  /** Only saved themes; the built-in ones are named by the text `theme.<id>`. */
  name?: string;
  readonly theme: Theme;
}

/** An option that works out its theme the first time it is needed. */
function option(id: string, build: () => Theme, name?: string): ThemeOption {
  let theme: Theme | undefined;
  return {
    id,
    name,
    get theme() {
      return (theme ??= build());
    },
  };
}

/** The keys of the site's texts that hold the design. */
export const DESIGN_KEYS = {
  theme: (id: string) => `design.theme.${id}`,
  /** The built-in themes that were deleted, separated by commas. */
  hidden: 'design.hidden-themes',
  /** The theme of visitors who have not chosen one. */
  default: 'design.default-theme',
} as const;

function readTheme(id: string, json: string): ThemeOption | null {
  try {
    const saved = JSON.parse(json) as SavedTheme;
    return option(
      id,
      () => ({
        ...themes['default'](),
        primary: generatePalette(saved.primary),
        secondary: generatePalette(saved.secondary),
        background: saved.background,
        text: saved.secondary,
        buttonTextColor: '#FFFFFF',
        fontFamily: `"${saved.fontBody}"`,
        fontFamilyHeader: `"${saved.fontHeading}"`,
      }),
      saved.name,
    );
  } catch {
    // Not a theme this version can read.
    return null;
  }
}

/** The themes to choose from: the built-in ones that were not deleted, then the saved ones. */
export function themeOptions(design: Record<string, string>): ThemeOption[] {
  const hidden = (design[DESIGN_KEYS.hidden] ?? '').split(',');
  const prefix = DESIGN_KEYS.theme('');
  const builtIn = Object.entries(themes).map(([id, build]) => option(id, build));
  const options = [
    ...builtIn.filter(({ id }) => !hidden.includes(id)),
    ...Object.keys(design)
      .filter((key) => key.startsWith(prefix))
      .sort()
      .map((key) => readTheme(key.slice(prefix.length), design[key]))
      .filter((item) => item !== null),
  ];
  return options.length ? options : builtIn;
}
