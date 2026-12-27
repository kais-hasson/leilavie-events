import { Injectable, computed, inject, signal } from '@angular/core';
import { ChartPart, ChartSeries } from '../../../../../@shared/components/chart/component/chart';
import { Finance } from '../../../../../models/models';
import { SiteState } from '../../../../../state/site.state';
import { ThemeState } from '../../../../../state/theme.state';
import { chartColors } from '../../../../../utils/chart-colors';
import { MONTHS, periodName, today, yearsOf } from '../../../../../utils/dates';
import { profitOf } from '../../../../../utils/money';

/** The money is in cents. */
export interface Totals {
  accepted: number;
  went: number;
  waiting: number;
  unpriced: number;
  received: number;
  spent: number;
  taxes: number;
  profit: number;
}

export interface Period extends Totals {
  id: string;
  name: string;
}

function totalsOf(rows: Finance[]): Totals {
  const accepted = rows.filter((row) => row.status === 'approved');
  const sum = (value: (row: Finance) => number | null) =>
    accepted.reduce((total, row) => total + (value(row) ?? 0), 0);
  return {
    accepted: accepted.length,
    went: accepted.filter((row) => row.attended).length,
    waiting: rows.filter((row) => row.status === 'pending').length,
    unpriced: accepted.filter((row) => row.priceCents === null).length,
    received: sum((row) => row.priceCents),
    spent: sum((row) => row.spentCents),
    taxes: sum((row) => row.taxCents),
    profit: sum(profitOf),
  };
}

@Injectable()
export class ManageDashboardState {
  private readonly site = inject(SiteState);
  private readonly themes = inject(ThemeState);
  /** Each amount keeps its color, which follows the theme. */
  private readonly colors = computed(() => {
    const [received, spent, taxes] = chartColors(this.themes.current().theme);
    return { received, spent, taxes, profit: 'var(--app-accent)' };
  });
  readonly all = signal<Finance[]>([]);
  readonly error = signal('');
  /** Empty means every year. */
  readonly year = signal(today().slice(0, 4));
  /** 01 to 12; empty means the whole year. */
  readonly month = signal('');
  readonly periodName = computed(() => periodName(this.year(), this.month()));
  readonly years = computed(() => yearsOf(this.all().map((row) => row.date)));

  /** The chosen year month by month, or every year. */
  readonly periods = computed<Period[]>(() => {
    const year = this.year();
    const periods = year
      ? MONTHS.filter(({ value }) => !this.month() || value === this.month()).map(
          ({ value, name }) => ({ id: `${year}-${value}`, name }),
        )
      : [...this.years()].reverse().map((name) => ({ id: name, name }));
    return periods.map((period) => ({
      ...period,
      ...totalsOf(this.all().filter((row) => row.date.startsWith(period.id))),
    }));
  });
  readonly total = computed(() => {
    const ids = this.periods().map(({ id }) => id);
    return totalsOf(this.all().filter((row) => ids.some((id) => row.date.startsWith(id))));
  });

  readonly labels = computed(() => this.periods().map(({ name }) => name));
  readonly moneySeries = computed(() => [
    this.series('received'),
    this.series('spent'),
    this.series('taxes'),
  ]);
  /** Where the money went: together these are what was received. */
  readonly moneyParts = computed<ChartPart[]>(() =>
    (['spent', 'taxes', 'profit'] as const).map((key) => ({
      name: this.site.text(`dashboard.${key}`),
      color: this.colors()[key === 'profit' ? 'received' : key],
      value: this.total()[key],
    })),
  );
  readonly profitSeries = computed(() => [this.series('profit')]);

  private series(key: 'received' | 'spent' | 'taxes' | 'profit'): ChartSeries {
    return {
      name: this.site.text(`dashboard.${key}`),
      color: this.colors()[key],
      values: this.periods().map((period) => period[key]),
    };
  }
}
