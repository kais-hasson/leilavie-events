import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGE_URLS } from '../../../../config/urls';
import { SiteState } from '../../../../state/site.state';

@Component({
  imports: [RouterLink],
  selector: 'app-policy-links',
  styleUrl: './policy-links.scss',
  templateUrl: './policy-links.html',
})
export class PolicyLinks {
  readonly urls = PAGE_URLS;
  readonly site = inject(SiteState);
}
