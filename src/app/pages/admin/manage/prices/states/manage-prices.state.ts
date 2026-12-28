import { Injectable, computed, inject, signal } from '@angular/core';
import { Finance } from '../../../../../models/models';
import { Tax } from '../../../../../config/taxes';
import { SiteState } from '../../../../../state/site.state';
import { money, profitOf, toCents } from '../../../../../utils/money';
import { PriceModel } from '../forms/manage-prices.form';

/** Tells the taxes apart in the list. */
export const taxKey = ({ name, percent }: Tax) => `${percent} ${name}`;

@Injectable()
export class ManagePricesState {
  private readonly site = inject(SiteState);
  readonly all = signal<Finance[]>([]);
  readonly rows = computed(() => this.all().filter((row) => row.status === 'approved'));
  readonly editing = signal<Finance | null>(null);
  /** The one to confirm deleting. */
  readonly deleting = signal<Finance | null>(null);
  readonly model = signal<PriceModel>({ price: null, tax: null, spent: null, attended: false });
  /** The chosen tax (see `taxKey`); empty when the amount is typed. */
  readonly rate = signal('');
  readonly percent = computed(
    () => this.site.taxes().find((tax) => taxKey(tax) === this.rate())?.percent ?? null,
  );
  readonly price = computed(() => this.model().price);
  readonly editingTaxes = signal(false);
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
