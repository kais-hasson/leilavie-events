import { Injectable, computed, signal } from '@angular/core';
import { Finance } from '../../../../../models/models';
import { money, profitOf, toCents } from '../../../../../utils/money';
import { PriceModel } from '../forms/manage-prices.form';

@Injectable()
export class ManagePricesState {
  readonly all = signal<Finance[]>([]);
  readonly rows = computed(() => this.all().filter((row) => row.status === 'approved'));
  readonly editing = signal<Finance | null>(null);
  readonly model = signal<PriceModel>({ price: null, tax: null, spent: null, attended: false });
  /** Of the amounts being typed. */
  readonly profit = computed(() => {
    const { price, tax, spent } = this.model();
    return money(
      profitOf({
        priceCents: toCents(price),
        taxCents: toCents(tax),
        spentCents: toCents(spent),
      }),
    );
  });
  readonly error = signal('');
}
