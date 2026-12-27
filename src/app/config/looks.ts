import { TextKey } from './content';

interface Look {
  /** Where the browser keeps the visitor's own choice; index.html reads these too. */
  storage: string;
  /** The text with what visitors see until they choose, set in Manage > Design. */
  design: string;
  title: TextKey;
  /** The first one is used when nothing else was chosen. */
  options: readonly { id: string; text: TextKey }[];
}

/** The parts of the site's look besides the theme. */
export const LOOKS = {
  layout: {
    storage: 'leilavie-layout',
    design: 'design.default-layout',
    title: 'settings.layout',
    options: [
      { id: 'leilavie', text: 'settings.leilavie' },
      { id: 'public', text: 'settings.public' },
      { id: 'studio', text: 'settings.studio' },
    ],
  },
  corners: {
    storage: 'leilavie-corners',
    design: 'design.default-corners',
    title: 'settings.corners',
    options: [
      { id: 'rounded', text: 'settings.rounded' },
      { id: 'square', text: 'settings.square' },
    ],
  },
  navigationMode: {
    storage: 'leilavie-navigation-mode',
    design: 'design.default-navigation-mode',
    title: 'settings.style',
    options: [
      { id: 'single-page', text: 'settings.single' },
      { id: 'pages', text: 'settings.pages' },
    ],
  },
} as const satisfies Record<string, Look>;

export type LookKind = keyof typeof LOOKS;
export type LookId = (typeof LOOKS)[LookKind]['options'][number]['id'];
export const LOOK_KINDS = Object.keys(LOOKS) as LookKind[];
