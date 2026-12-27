import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { TextKey } from '../../../../config/content';
import { PreferencesService } from '../../../../services/preferences.service';
import { SiteState } from '../../../../state/site.state';
import { printOnly } from '../../../../utils/print';
import { LineIcon } from '../../line-icon/component/line-icon';

const TYPES = ['pie', 'line', 'bar', 'row'] as const;
export type ChartType = (typeof TYPES)[number];

/** A part of a pie. */
export interface ChartPart {
  name: string;
  color: string;
  value: number;
}

/** A pie with more parts than this is hard to read; the smallest are put together. */
const MOST_PARTS = 5;

export interface ChartSeries {
  name: string;
  color: string;
  /** One value per label. */
  values: number[];
}

/** The nearest round step (1, 2 or 5 times a power of ten) that gives about four lines. */
function niceStep(range: number): number {
  const rough = range / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  return ([1, 2, 5].find((step) => step * power >= rough) ?? 10) * power;
}

/**
 * Numbers for each label, drawn the way the reader chooses; the browser remembers it.
 */
@Component({
  imports: [LineIcon],
  selector: 'app-chart',
  styleUrl: './chart.scss',
  templateUrl: './chart.html',
})
export class Chart {
  readonly site = inject(SiteState);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly preferences = inject(PreferencesService);
  /** Names the chart, to remember its type. */
  readonly id = input.required<string>();
  readonly types = TYPES;
  /** What is shown until the reader chooses. */
  readonly initial = input<ChartType>('bar');
  /** What a pie is made of, when it is not the labels of the only series. */
  readonly pie = input<ChartPart[]>();
  private readonly chosen = signal('');
  readonly type = computed<ChartType>(() => {
    const name = this.chosen() || this.preferences.read(this.storageKey());
    return TYPES.find((type) => type === name) ?? this.initial();
  });
  private readonly storageKey = computed(() => `leilavie-chart-${this.id()}`);

  readonly heading = input.required<string>();
  /** The time the numbers are of, for paper; empty means all of it. */
  readonly period = input('');
  readonly labels = input.required<string[]>();
  readonly series = input.required<ChartSeries[]>();
  /** How values read in the tooltip, and beside the lines. */
  readonly format = input<(value: number) => string>(String);
  readonly short = input<(value: number) => string>(String);

  /** The top of the scale while there is nothing to show. */
  readonly emptyTop = input(10_000);

  /** Values are whole (cents, people), so the lines are too. */
  readonly ticks = computed(() => {
    const values = this.series().flatMap((item) => item.values);
    const high = Math.max(0, ...values);
    const low = Math.min(0, ...values);
    // Without any data the lines still need a scale.
    const step = Math.max(1, niceStep(high - low || this.emptyTop()));
    const first = Math.floor(low / step);
    const last = Math.max(Math.ceil(high / step), first + 1);
    return Array.from({ length: last - first + 1 }, (_, index) => (first + index) * step);
  });

  /** With many labels only some are written; the others are in the tooltip. */
  readonly labelStep = computed(() => Math.ceil(this.labels().length / 12));

  /** The lines, as SVG paths on a 100 by 100 plot. */
  readonly paths = computed(() =>
    this.series().map((item) => ({
      ...item,
      line: `M${item.values.map((value, band) => `${this.middle(band)} ${100 - this.at(value)}`).join('L')}`,
    })),
  );

  private readonly pieParts = computed(() => this.pie() ?? this.labelParts());
  /** A loss cannot be a part of a whole. */
  readonly hasLoss = computed(() => this.pieParts().some(({ value }) => value < 0));

  /** The parts of the pie, clockwise from the top; `start` and `share` are of 100. */
  readonly parts = computed(() => {
    const parts = this.pieParts().filter(({ value }) => value >= 0);
    const total = parts.reduce((sum, { value }) => sum + value, 0);
    let start = 0;
    return parts.map((part) => {
      const share = total ? (part.value / total) * 100 : 0;
      // A thin gap between the parts; the dash and the rest are the whole circle together.
      const dash = share >= 100 ? 100 : Math.max(share - 0.8, 0.2);
      const drawn = { ...part, dash, share, start };
      start += share;
      return drawn;
    });
  });

  /** The labels of the only series, the largest first and in the strongest color. */
  private labelParts(): ChartPart[] {
    const values = this.series()[0]?.values ?? [];
    const found = values
      .map((value, index) => ({ name: this.labels()[index], value }))
      .filter(({ value }) => value)
      .sort((a, b) => b.value - a.value);
    const gains = found.filter(({ value }) => value > 0);
    const shown = gains.length > MOST_PARTS + 1 ? gains.slice(0, MOST_PARTS) : gains;
    const rest = gains.slice(shown.length).reduce((sum, { value }) => sum + value, 0);
    const parts = shown.map((part, index) => ({
      ...part,
      color: `color-mix(in oklab, var(--app-accent) ${100 - index * 15}%, var(--app-background))`,
    }));
    const grey = 'color-mix(in srgb, var(--app-body) 35%, var(--app-background))';
    return [
      ...parts,
      ...(rest ? [{ name: this.site.text('chart.other'), value: rest, color: grey }] : []),
      ...found.filter(({ value }) => value < 0).map((part) => ({ ...part, color: grey })),
    ];
  }

  print(): void {
    printOnly(this.element, [this.heading(), this.period()].filter(Boolean).join(' '));
  }

  choose(type: string): void {
    this.chosen.set(type);
    this.preferences.write(this.storageKey(), type);
  }

  typeName(type: ChartType): string {
    return this.site.text(`chart.${type}` as TextKey);
  }

  /** The middle of a label's band, in percent. */
  middle(band: number): number {
    return ((band + 0.5) / this.labels().length) * 100;
  }

  /** The height of a value in the plot, in percent. */
  at(value: number): number {
    const ticks = this.ticks();
    const bottom = ticks[0];
    return ((value - bottom) / (ticks[ticks.length - 1] - bottom)) * 100;
  }

  /** The length of a value's bar, in percent. */
  size(value: number): number {
    return Math.abs(this.at(value) - this.at(0));
  }

  describe(band: number): string {
    const values = this.series().map((item) => `${item.name} ${this.format()(item.values[band])}`);
    return `${this.labels()[band]}: ${values.join(', ')}`;
  }
}
