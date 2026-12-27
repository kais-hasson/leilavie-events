import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { LineIcon } from '../../../../@shared/components/line-icon/component/line-icon';
import { MenuDropdown } from '../../../../@shared/components/menu-dropdown/component/menu-dropdown';
import { TopBar } from '../../../../@shared/components/top-bar/component/top-bar';
import { SiteState } from '../../../../state/site.state';
import { ManageAppointments } from '../appointments/component/manage-appointments';
import { ManageCatalog } from '../catalog/component/manage-catalog';
import { ManageDashboard } from '../dashboard/component/manage-dashboard';
import { ManageDesign } from '../design/component/manage-design';
import { ManagePhotos } from '../photos/component/manage-photos';
import { ManagePrices } from '../prices/component/manage-prices';
import { ManagePrivileges } from '../privileges/component/manage-privileges';
import { ManageSiteData } from '../site-data/component/manage-site-data';
import { ManageState } from '../states/manage.state';
import { ManageTexts } from '../texts/component/manage-texts';
import { ManageVisitors } from '../visitors/component/manage-visitors';
import { ManageUsers } from '../users/component/manage-users';

@Component({
  imports: [
    LineIcon,
    MenuDropdown,
    NgTemplateOutlet,
    TopBar,
    ManageAppointments,
    ManageCatalog,
    ManageDashboard,
    ManageDesign,
    ManagePhotos,
    ManagePrices,
    ManagePrivileges,
    ManageSiteData,
    ManageTexts,
    ManageUsers,
    ManageVisitors,
  ],
  providers: [ManageState],
  selector: 'app-manage',
  styleUrl: './manage.scss',
  templateUrl: './manage.html',
})
export class Manage {
  readonly site = inject(SiteState);
  readonly state = inject(ManageState);
}
