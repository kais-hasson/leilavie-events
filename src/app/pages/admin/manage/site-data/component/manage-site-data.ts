import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Chart } from '../../../../../@shared/components/chart/component/chart';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { PeriodPicker } from '../../../../../@shared/components/period-picker/component/period-picker';
import { FinancesService } from '../../../../../services/finances.service';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { count } from '../../../../../utils/count';
import { ManageUsersService } from '../../users/services/manage-users.service';
import { ManageSiteDataState } from '../states/manage-site-data.state';

/** What customers ask for, and what is on the site. */
@Component({
  imports: [Chart, LineIcon, PeriodPicker],
  providers: [ManageSiteDataState, ManageUsersService],
  selector: 'app-manage-site-data',
  styleUrl: './manage-site-data.scss',
  templateUrl: './manage-site-data.html',
  host: { class: 'flex flex-col gap-3' },
})
export class ManageSiteData {
  readonly site = inject(SiteState);
  readonly state = inject(ManageSiteDataState);
  readonly number = count;

  constructor() {
    const error = (response: HttpErrorResponse) =>
      this.state.error.set(this.site.errorText(response));
    inject(FinancesService)
      .getAll()
      .subscribe({ next: (rows) => this.state.all.set(rows), error });
    if (inject(AuthState).can('users.read')) {
      inject(ManageUsersService)
        .getAll()
        .subscribe({
          next: (users) =>
            this.state.customers.set(
              users.filter(({ roles }) => roles.includes('CUSTOMER')).length,
            ),
          error,
        });
    }
  }
}
