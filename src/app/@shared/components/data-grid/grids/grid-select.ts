import { Component, signal } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

export interface GridSelectOptions<T> {
  options: { value: string; text: string }[];
  enabled: (row: T) => boolean;
  change: (row: T, value: string) => void;
}

/** A dropdown in a cell. It keeps the saved value until the row changes. */
@Component({
  selector: 'app-grid-select',
  styleUrl: './grid-select.scss',
  templateUrl: './grid-select.html',
})
export class GridSelect<T> implements ICellRendererAngularComp {
  readonly params = signal<(ICellRendererParams<T> & GridSelectOptions<T>) | null>(null);

  agInit(params: ICellRendererParams<T> & GridSelectOptions<T>): void {
    this.params.set(params);
  }

  refresh(params: ICellRendererParams<T> & GridSelectOptions<T>): boolean {
    this.params.set(params);
    return true;
  }

  pick(row: T, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const value = select.value;
    select.value = this.params()?.value;
    this.params()?.change(row, value);
  }
}
