import { Component, computed, input } from '@angular/core';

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

/** Bars side by side for each label, above and below zero. Every value is in the tooltip. */
@Component({
  selector: 'app-bar-chart',
  styleUrl: './bar-chart.scss',
  templateUrl: './bar-chart.html',
})
export class BarChart {
  readonly heading = input.required<string>();
  readonly labels = input.required<string[]>();
  readonly series = input.required<ChartSeries[]>();
  /** How values read in the tooltip, and beside the lines. */
  readonly format = input<(value: number) => string>(String);
  readonly short = input<(value: number) => string>(String);

  readonly ticks = computed(() => {
    const values = this.series().flatMap((item) => item.values);
    const high = Math.max(0, ...values);
    const low = Math.min(0, ...values);
    // Without any data the lines still need a scale.
    const step = niceStep(high - low || 10_000);
    const first = Math.floor(low / step);
    const last = Math.max(Math.ceil(high / step), first + 1);
    return Array.from({ length: last - first + 1 }, (_, index) => (first + index) * step);
  });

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
