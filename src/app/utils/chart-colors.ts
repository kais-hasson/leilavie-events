import {
  clampChroma,
  converter,
  differenceEuclidean,
  filterDeficiencyDeuter,
  filterDeficiencyProt,
  formatHex,
  parse,
  wcagContrast,
} from 'culori';
import { Theme } from '../config/themes';

/** How light the three bars are, for light, dark and in-between backgrounds. */
const LIGHTNESS = [
  [0.53, 0.62, 0.44],
  [0.6, 0.7, 0.5],
  [0.88, 0.94, 0.8],
];
/** Turns around the color wheel to try, from the theme's color. */
const TURNS = [60, 90, 120, 150, 180, 210, 240, 270, 300];
const PAIRS = [
  [0, 1],
  [1, 2],
  [0, 2],
];
/** The smallest differences that are easy to see, in general and when color-blind. */
const EASY = 0.15;
const EASY_COLOR_BLIND = 0.08;

const difference = differenceEuclidean('oklab');
const colorBlind = [filterDeficiencyProt(1), filterDeficiencyDeuter(1)];

/** How easy the colors are to tell apart, for every reader; 1 is enough. */
function apart(set: string[]): number {
  const least = (colors: string[]) =>
    Math.min(...PAIRS.map(([a, b]) => difference(colors[a], colors[b])));
  return Math.min(
    least(set) / EASY,
    ...colorBlind.map(
      (see) => least(set.map((color) => formatHex(see(parse(color)!)) ?? color)) / EASY_COLOR_BLIND,
    ),
  );
}

/** Three bar colors that start from the theme's secondary color and stand out from its background. */
export function chartColors({ secondary, background }: Pick<Theme, 'secondary' | 'background'>) {
  const hue = converter('oklch')(secondary[500])?.h ?? 0;
  const make = (steps: number[], turns: number[]) =>
    steps.map((l, index) =>
      formatHex(clampChroma({ mode: 'oklch', l, c: 0.15, h: (hue + turns[index]) % 360 }, 'oklch')),
    );
  const contrast = (steps: number[]) =>
    Math.min(...make(steps, [0, 120, 240]).map((color) => wcagContrast(color, background)));
  const steps =
    LIGHTNESS.find((item) => contrast(item) >= 3) ??
    LIGHTNESS.reduce((a, b) => (contrast(a) >= contrast(b) ? a : b));
  return TURNS.flatMap((second) => TURNS.map((third) => make(steps, [0, second, third])))
    .map((set) => ({ set, score: apart(set) }))
    .reduce((a, b) => (a.score >= b.score ? a : b)).set;
}
