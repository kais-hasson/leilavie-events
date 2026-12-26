import { NOT_FOUND_URLS } from '../drivers/not-found.urls';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteState } from '../../../state/site.state';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export class NotFound {
  readonly urls = NOT_FOUND_URLS;

  readonly site = inject(SiteState);
}
