import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { Chart } from '../../../../../@shared/components/chart/component/chart';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { PeriodPicker } from '../../../../../@shared/components/period-picker/component/period-picker';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { FinancesService } from '../../../../../services/finances.service';
import { PhoneState } from '../../../../../state/phone.state';
import { SiteState } from '../../../../../state/site.state';
import { money, shortMoney } from '../../../../../utils/money';
import { ManageState } from '../../states/manage.state';
import { periodColumns } from '../grids/manage-dashboard.grid';
import { ManageDashboardState } from '../states/manage-dashboard.state';

/** How many appointments there were, and what they brought in and cost. */
@Component({
  imports: [Chart, DataGrid, LineIcon, PeriodPicker],
  providers: [ManageDashboardState],
  selector: 'app-manage-dashboard',
  styleUrl: './manage-dashboard.scss',
  templateUrl: './manage-dashboard.html',
  host: { class: 'flex flex-col gap-3' },
})
export class ManageDashboard {
  readonly site = inject(SiteState);
  readonly state = inject(ManageDashboardState);
  readonly manage = inject(ManageState);
  readonly money = money;
  readonly shortMoney = shortMoney;
  private readonly phone = inject(PhoneState).isPhone;
  readonly columns = computed(() => periodColumns((key) => this.site.text(key), this.phone()));

  constructor() {
    inject(FinancesService)
      .getAll()
      .subscribe({
        next: (rows) => this.state.all.set(rows),
        error: (error: HttpErrorResponse) => this.state.error.set(this.site.errorText(error)),
      });
  }
}
