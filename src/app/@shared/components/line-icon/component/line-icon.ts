import { Component, computed, input } from '@angular/core';
import { ICONS, IconName } from '../../../../config/icons';

/** An outline icon in the color of the text around it. */
@Component({
  selector: 'app-line-icon',
  styleUrl: './line-icon.scss',
  templateUrl: './line-icon.html',
})
export class LineIcon {
  readonly name = input.required<IconName>();
  readonly path = computed(() => ICONS[this.name()]);
}
