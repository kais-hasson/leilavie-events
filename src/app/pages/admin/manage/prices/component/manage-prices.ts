import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom, switchMap, tap } from 'rxjs';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { Modal } from '../../../../../@shared/components/modal/component/modal';
import { Finance } from '../../../../../models/models';
import { FinancesService } from '../../../../../services/finances.service';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { toCents } from '../../../../../utils/money';
import { priceForm } from '../forms/manage-prices.form';
import { priceColumns } from '../grids/manage-prices.grid';
import { ManagePricesState } from '../states/manage-prices.state';

/** The price, tax and costs of the accepted appointments. */
@Component({
  imports: [DataGrid, DatePipe, FormField, FormRoot, Modal],
  providers: [ManagePricesState],
  selector: 'app-manage-prices',
  styleUrl: './manage-prices.scss',
  templateUrl: './manage-prices.html',
})
export class ManagePrices {
  private readonly api = inject(FinancesService);
  private readonly auth = inject(AuthState);
  readonly site = inject(SiteState);
  readonly state = inject(ManagePricesState);
  readonly form = priceForm(this.state.model, () => this.save());
  readonly columns = computed(() =>
    priceColumns(
      (key) => this.site.text(key),
      this.auth.can('finances.update') ? (row) => this.open(row) : undefined,
    ),
  );

  constructor() {
    this.load().subscribe({ error: (error: HttpErrorResponse) => this.fail(error) });
  }

  /** The part of the price that is tax, at this rate. */
  fillTax(percent: number): void {
    const { price } = this.state.model();
    if (price && percent >= 0) {
      const tax = toCents(price - price / (1 + percent / 100)) / 100;
      this.state.model.update((model) => ({ ...model, tax }));
    }
  }

  private open(row: Finance): void {
    const dollars = (cents: number | null) => (cents === null ? null : cents / 100);
    this.state.error.set('');
    this.form().reset({
      price: dollars(row.priceCents),
      tax: dollars(row.taxCents),
      spent: dollars(row.spentCents),
      attended: row.attended ?? false,
    });
    this.state.editing.set(row);
  }

  private async save(): Promise<void> {
    const row = this.state.editing();
    const { price, tax, spent, attended } = this.state.model();
    if (!row) {
      return;
    }
    this.state.error.set('');
    const value = {
      priceCents: toCents(price),
      taxCents: toCents(tax),
      spentCents: toCents(spent),
      attended,
    };
    try {
      await firstValueFrom(this.api.save(row.id, value).pipe(switchMap(() => this.load())));
      this.state.editing.set(null);
    } catch (error) {
      this.fail(error as HttpErrorResponse);
    }
  }

  private load() {
    return this.api.getAll().pipe(tap((rows) => this.state.all.set(rows)));
  }

  private fail(error: HttpErrorResponse): void {
    this.state.error.set(this.site.errorText(error));
  }
}
