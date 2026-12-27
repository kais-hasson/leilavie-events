import { Injectable, computed, inject, signal } from '@angular/core';
import { ChartPart } from '../../../../../@shared/components/chart/component/chart';
import { Finance } from '../../../../../models/models';
import { SiteState } from '../../../../../state/site.state';
import { ThemeState } from '../../../../../state/theme.state';
import { readNote, servicesOf } from '../../../../../utils/booking-note';
import { chartColors } from '../../../../../utils/chart-colors';
import { MONTHS, periodName, today, yearsOf } from '../../../../../utils/dates';

const STATUSES = ['approved', 'pending', 'rejected'] as const;

@Injectable()
export class ManageSiteDataState {
  private readonly site = inject(SiteState);
  private readonly themes = inject(ThemeState);
  readonly all = signal<Finance[]>([]);
  readonly error = signal('');
  /** Null when the signed-in user may not see users. */
  readonly customers = signal<number | null>(null);
  /** Empty means every year. */
  readonly year = signal(today().slice(0, 4));
  readonly periodName = computed(() => periodName(this.year()));
  readonly years = computed(() => yearsOf(this.all().map((row) => row.date)));
  /** The requests of the chosen year, by the day of the event. */
  readonly rows = computed(() => this.all().filter((row) => row.date.startsWith(this.year())));
  readonly guests = computed(() =>
    this.rows()
      .filter((row) => row.status === 'approved')
      .reduce((sum, row) => sum + Number(readNote(row.note).guests), 0),
  );

  /** The most wanted service first. */
  readonly services = computed(() => {
    const titles = this.site.catalog('services').map(({ title }) => title);
    const totals = new Map(titles.map((title) => [title, 0]));
    this.rows()
      .flatMap((row) => servicesOf(row.note, titles))
      .forEach((title) => totals.set(title, (totals.get(title) ?? 0) + 1));
    return this.chart([...totals].sort(([, a], [, b]) => b - a));
  });
  readonly status = computed(() =>
    this.chart(
      STATUSES.map((status) => [
        this.site.text(`booking.${status}`),
        this.rows().filter((row) => row.status === status).length,
      ]),
    ),
  );
  readonly statusParts = computed<ChartPart[]>(() => {
    const colors = chartColors(this.themes.current().theme);
    const { labels, series } = this.status();
    return labels.map((name, index) => ({
      name,
      color: colors[index],
      value: series[0].values[index],
    }));
  });
  readonly months = computed(() =>
    this.chart(
      MONTHS.map(({ value, name }) => [
        name,
        this.rows().filter((row) => row.date.slice(5, 7) === value).length,
      ]),
    ),
  );
  readonly weekdays = computed(() =>
    this.chart(
      this.site
        .lines('booking.weekdays')
        .map((name, index) => [
          name,
          this.rows().filter((row) => new Date(`${row.date}T00:00:00Z`).getUTCDay() === index)
            .length,
        ]),
    ),
  );

  private chart(entries: [label: string, value: number][]) {
    return {
      labels: entries.map(([label]) => label),
      series: [
        {
          name: this.site.text('site-data.requests'),
          color: 'var(--app-accent)',
          values: entries.map(([, value]) => value),
        },
      ],
    };
  }
}
