import { Component, computed, inject, input, signal } from '@angular/core';
import { TextKey } from '../../../../config/content';
import { PreferencesService } from '../../../../services/preferences.service';
import { SiteState } from '../../../../state/site.state';

export type ChartType = 'bar' | 'line' | 'area' | 'row' | 'pie';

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
 * Numbers for each label, drawn the way the reader chooses; the browser remembers it. A pie takes
 * one series without negative values, and a color for each label.
 */
@Component({
  selector: 'app-chart',
  styleUrl: './chart.scss',
  templateUrl: './chart.html',
})
export class Chart {
  readonly site = inject(SiteState);
  private readonly preferences = inject(PreferencesService);
  /** Names the chart, to remember its type. */
  readonly id = input.required<string>();
  /** The first one is shown until the reader chooses. */
  readonly types = input<readonly ChartType[]>(['bar', 'line', 'area', 'row']);
  /** The colors of a pie's parts. */
  readonly partColors = input<string[]>([]);
  private readonly chosen = signal('');
  readonly type = computed<ChartType>(() => {
    const name = this.chosen() || this.preferences.read(this.storageKey());
    return this.types().find((type) => type === name) ?? this.types()[0];
  });
  private readonly storageKey = computed(() => `leilavie-chart-${this.id()}`);

  readonly heading = input.required<string>();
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

  /** The lines, or the areas under them, as SVG paths on a 100 by 100 plot. */
  readonly paths = computed(() =>
    this.series().map((item) => {
      const points = item.values.map(
        (value, band) => `${this.middle(band)} ${100 - this.at(value)}`,
      );
      const line = `M${points.join('L')}`;
      const zero = 100 - this.at(0);
      return {
        ...item,
        line,
        area: `${line}L${this.middle(item.values.length - 1)} ${zero}L${this.middle(0)} ${zero}Z`,
      };
    }),
  );

  /** The parts of the pie, clockwise from the top; `start` and `share` are of 100. */
  readonly parts = computed(() => {
    const values = this.series()[0]?.values ?? [];
    const total = values.reduce((sum, value) => sum + value, 0);
    let start = 0;
    return values.map((value, index) => {
      const share = total ? (value / total) * 100 : 0;
      // A thin gap between the parts; the dash and the rest are the whole circle together.
      const dash = share >= 100 ? 100 : Math.max(share - 0.8, 0.2);
      const part = {
        dash,
        name: this.labels()[index],
        color: this.partColors()[index],
        value,
        share,
        start,
      };
      start += share;
      return part;
    });
  });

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
