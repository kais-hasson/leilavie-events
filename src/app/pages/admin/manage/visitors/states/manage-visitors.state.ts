import { Injectable, computed, inject, signal } from '@angular/core';
import { ChartPart, ChartSeries } from '../../../../../@shared/components/chart/component/chart';
import { VisitDay } from '../../../../../models/models';
import { SiteState } from '../../../../../state/site.state';
import { ThemeState } from '../../../../../state/theme.state';
import { chartColors } from '../../../../../utils/chart-colors';
import { MONTHS, periodName, today, yearsOf } from '../../../../../utils/dates';

export interface VisitPeriod {
  /** The start of its dates: a year, a month or a day. */
  id: string;
  name: string;
  visitors: number;
  visits: number;
}

@Injectable()
export class ManageVisitorsState {
  private readonly site = inject(SiteState);
  private readonly themes = inject(ThemeState);
  private readonly now = today();
  readonly all = signal<VisitDay[]>([]);
  readonly error = signal('');
  /** Empty means every year. */
  readonly year = signal(this.now.slice(0, 4));
  /** 01 to 12; empty means the whole year. */
  readonly month = signal(this.now.slice(5, 7));
  readonly periodName = computed(() => periodName(this.year(), this.month()));
  readonly years = computed(() => yearsOf(this.all().map(({ day }) => day)));

  readonly today = computed(() => this.totalOf(this.now));
  readonly thisMonth = computed(() => this.totalOf(this.now.slice(0, 7)));
  readonly ever = computed(() => this.totalOf(''));

  /** The chosen month day by day, the year month by month, or every year. */
  readonly periods = computed<VisitPeriod[]>(() => {
    const year = this.year();
    const month = this.month();
    let periods: { id: string; name: string }[];
    if (!year) {
      periods = [...this.years()].reverse().map((id) => ({ id, name: id }));
    } else if (!month) {
      periods = MONTHS.map(({ value, name }) => ({ id: `${year}-${value}`, name }));
    } else {
      const name = MONTHS.find(({ value }) => value === month)?.name;
      const days = new Date(Number(year), Number(month), 0).getDate();
      periods = Array.from({ length: days }, (_, index) => ({
        id: `${year}-${month}-${String(index + 1).padStart(2, '0')}`,
        name: `${name} ${index + 1}`,
      }));
    }
    // Days to come would look like days without visitors.
    return periods
      .filter(({ id }) => id <= this.now)
      .map((period) => ({ ...period, ...this.totalOf(period.id) }));
  });

  readonly labels = computed(() => this.periods().map(({ name }) => name));
  readonly series = computed<ChartSeries[]>(() => {
    const colors = chartColors(this.themes.current().theme);
    return (['visitors', 'visits'] as const).map((key, index) => ({
      name: this.site.text(`visitors.${key}`),
      color: colors[index],
      values: this.periods().map((period) => period[key]),
    }));
  });

  /** Every visit is someone's first of the day, or another one. */
  readonly parts = computed<ChartPart[]>(() => {
    const colors = chartColors(this.themes.current().theme);
    const sum = (key: 'visitors' | 'visits') =>
      this.periods().reduce((total, period) => total + period[key], 0);
    const visitors = sum('visitors');
    return [
      { name: this.site.text('visitors.first'), color: colors[0], value: visitors },
      { name: this.site.text('visitors.again'), color: colors[1], value: sum('visits') - visitors },
    ];
  });

  private totalOf(start: string) {
    const days = this.all().filter(({ day }) => day.startsWith(start));
    return {
      visitors: days.reduce((sum, { visitors }) => sum + visitors, 0),
      visits: days.reduce((sum, { visits }) => sum + visits, 0),
    };
  }
}
