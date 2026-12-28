import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom, switchMap, tap } from 'rxjs';
import { DataGrid } from '../../../../../@shared/components/data-grid/component/data-grid';
import { DeleteDialog } from '../../../../../@shared/components/delete-dialog/component/delete-dialog';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { Modal } from '../../../../../@shared/components/modal/component/modal';
import { TaxEditor } from '../../../../../@shared/components/tax-editor/component/tax-editor';
import { Finance } from '../../../../../models/models';
import { FinancesService } from '../../../../../services/finances.service';
import { AuthState } from '../../../../../state/auth.state';
import { SiteState } from '../../../../../state/site.state';
import { taxOf, toCents } from '../../../../../utils/money';
import { priceForm } from '../forms/manage-prices.form';
import { priceColumns } from '../grids/manage-prices.grid';
import { ManagePricesState, taxKey } from '../states/manage-prices.state';

/** The price, tax and costs of the accepted appointments. */
@Component({
  imports: [DataGrid, DatePipe, DeleteDialog, FormField, FormRoot, LineIcon, Modal, TaxEditor],
  providers: [ManagePricesState],
  selector: 'app-manage-prices',
  styleUrl: './manage-prices.scss',
  templateUrl: './manage-prices.html',
})
export class ManagePrices {
  readonly api = inject(FinancesService);
  private readonly auth = inject(AuthState);
  /** How many taxes there were before editing them. */
  private taxCount = 0;
  readonly site = inject(SiteState);
  readonly state = inject(ManagePricesState);
  readonly form = priceForm(this.state.model, () => this.save());
  readonly taxKey = taxKey;
  /** The taxes are saved with the site's texts. */
  readonly canEditTaxes = computed(() => this.auth.can('content.update'));
  readonly columns = computed(() =>
    priceColumns(
      (key) => this.site.text(key),
      this.auth.can('finances.update') ? (row) => this.open(row) : undefined,
      (row) => this.state.deleting.set(row),
    ),
  );

  constructor() {
    this.load().subscribe({ error: (error: HttpErrorResponse) => this.fail(error) });
    // The tax follows the price and the chosen rate, until an amount is typed.
    effect(() => {
      const price = this.state.price();
      const percent = this.state.percent();
      if (percent !== null) {
        const tax = price === null ? null : taxOf(toCents(price), percent) / 100;
        this.state.model.update((model) => (model.tax === tax ? model : { ...model, tax }));
      }
    });
  }

  deleted(): void {
    this.state.deleting.set(null);
    this.load().subscribe({ error: (error: HttpErrorResponse) => this.fail(error) });
  }

  editTaxes(): void {
    this.taxCount = this.site.taxes().length;
    this.state.editingTaxes.set(true);
  }

  /** Chooses a tax that was just added; one that is gone leaves its amount. */
  taxesSaved(): void {
    const taxes = this.site.taxes();
    if (taxes.length > this.taxCount) {
      this.state.rate.set(taxKey(taxes[taxes.length - 1]));
    } else if (this.state.percent() === null) {
      this.state.rate.set('');
    }
    this.state.editingTaxes.set(false);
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
    this.state.rate.set(this.rateOf(row));
    this.state.editing.set(row);
  }

  /** The tax that gives the saved amount; the first one for a new price. */
  private rateOf({ priceCents, taxCents }: Finance): string {
    const taxes = this.site.taxes();
    const tax = priceCents
      ? taxes.find(({ percent }) => taxOf(priceCents, percent) === taxCents)
      : taxes[0];
    return tax ? taxKey(tax) : '';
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
