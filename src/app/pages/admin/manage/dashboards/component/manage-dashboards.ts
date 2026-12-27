import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { PreferencesService } from '../../../../../services/preferences.service';
import { SiteState } from '../../../../../state/site.state';
import { printOnly } from '../../../../../utils/print';
import { ManageDashboard } from '../../dashboard/component/manage-dashboard';
import { ManageSiteData } from '../../site-data/component/manage-site-data';
import { ManageVisitors } from '../../visitors/component/manage-visitors';

const VIEWS = [
  { id: 'money', title: 'dashboards.money', help: 'dashboards.money-help' },
  { id: 'visitors', title: 'manage.visitors', help: 'manage.visitors-help' },
  { id: 'site-data', title: 'manage.site-data', help: 'manage.site-data-help' },
] as const;

const VIEW_STORAGE_KEY = 'leilavie-dashboard';

/** The dashboards on one page, one at a time; the browser remembers which. */
@Component({
  imports: [LineIcon, ManageDashboard, ManageSiteData, ManageVisitors],
  selector: 'app-manage-dashboards',
  styleUrl: './manage-dashboards.scss',
  templateUrl: './manage-dashboards.html',
  host: { class: 'flex flex-col gap-3' },
})
export class ManageDashboards {
  readonly site = inject(SiteState);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly preferences = inject(PreferencesService);
  readonly views = VIEWS;
  private readonly chosen = signal(this.preferences.read(VIEW_STORAGE_KEY));
  readonly view = computed(() => VIEWS.find(({ id }) => id === this.chosen()) ?? VIEWS[0]);

  /** The figures and the charts; the table has pages, so it stays out. */
  print(): void {
    printOnly(this.element, this.site.text(this.view().title));
  }

  choose(id: string): void {
    this.chosen.set(id);
    this.preferences.write(VIEW_STORAGE_KEY, id);
  }
}
