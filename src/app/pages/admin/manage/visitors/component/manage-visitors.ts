import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { Chart } from '../../../../../@shared/components/chart/component/chart';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { PeriodPicker } from '../../../../../@shared/components/period-picker/component/period-picker';
import { VisitsService } from '../../../../../services/visits.service';
import { SiteState } from '../../../../../state/site.state';
import { count } from '../../../../../utils/count';
import { visitorColumns } from '../grids/manage-visitors.grid';
import { ManageVisitorsState } from '../states/manage-visitors.state';

/** How many people visit the site. */
@Component({
  imports: [Chart, DataGrid, LineIcon, PeriodPicker],
  providers: [ManageVisitorsState],
  selector: 'app-manage-visitors',
  styleUrl: './manage-visitors.scss',
  templateUrl: './manage-visitors.html',
  host: { class: 'flex flex-col gap-3' },
})
export class ManageVisitors {
  readonly site = inject(SiteState);
  readonly state = inject(ManageVisitorsState);
  readonly number = count;
  readonly columns = computed(() => visitorColumns((key) => this.site.text(key)));

  constructor() {
    inject(VisitsService)
      .getAll()
      .subscribe({
        next: (days) => this.state.all.set(days),
        error: (error: HttpErrorResponse) =>
          this.state.error.set(this.site.errorText(error, { 404: 'error.unavailable' })),
      });
  }
}
