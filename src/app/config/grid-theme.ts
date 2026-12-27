import { themeQuartz } from 'ag-grid-community';

/** AG Grid in the site's colors and fonts; it follows the theme and the Design tab. */
export const gridTheme = themeQuartz.withParams({
  accentColor: 'var(--app-accent)',
  backgroundColor: 'var(--app-background)',
  foregroundColor: 'var(--app-body)',
  borderColor: 'color-mix(in srgb, var(--app-accent) 15%, transparent)',
  browserColorScheme: 'inherit',
  cellTextColor: 'var(--app-body)',
  chromeBackgroundColor: 'transparent',
  dataBackgroundColor: 'var(--app-background)',
  fontFamily: 'var(--app-font-family)',
  fontSize: 14,
  headerBackgroundColor: 'color-mix(in srgb, var(--app-primary-500) 35%, var(--app-background))',
  headerFontSize: 12,
  headerFontWeight: 600,
  headerTextColor: 'var(--app-body)',
  menuBackgroundColor: 'var(--app-background)',
  oddRowBackgroundColor: 'color-mix(in srgb, var(--app-primary-500) 10%, var(--app-background))',
  rowHeight: 52,
  rowHoverColor: 'color-mix(in srgb, var(--app-accent) 10%, transparent)',
  wrapperBorderRadius: 12,
});
