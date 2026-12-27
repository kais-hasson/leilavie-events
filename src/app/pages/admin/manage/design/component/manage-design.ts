import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { LineIcon } from '../../../../../@shared/components/line-icon/component/line-icon';
import { LookPicker } from '../../../../../@shared/components/look-picker/component/look-picker';
import { Modal } from '../../../../../@shared/components/modal/component/modal';
import { FONTS, TextKey } from '../../../../../config/content';
import { LOOKS, LOOK_KINDS, LookId, LookKind } from '../../../../../config/looks';
import { DESIGN_KEYS, ThemeOption } from '../../../../../config/themes';
import { ThemeService } from '../../../../../services/theme.service';
import { SettingsState } from '../../../../../state/settings.state';
import { SiteState } from '../../../../../state/site.state';
import { ThemeState } from '../../../../../state/theme.state';
import { hexColor } from '../../../../../utils/hex-color';
import { designForm } from '../forms/manage-design.form';
import { ManageDesignService } from '../services/manage-design.service';
import { ManageDesignState } from '../states/manage-design.state';

type ColorField = 'primary' | 'secondary' | 'background';

/** The site's themes: new ones are made here, and any but the last can be deleted. */
@Component({
  imports: [FormField, FormRoot, LineIcon, LookPicker, Modal],
  providers: [ManageDesignService, ManageDesignState],
  selector: 'app-manage-design',
  styleUrl: './manage-design.scss',
  templateUrl: './manage-design.html',
})
export class ManageDesign {
  private readonly site = inject(SiteState);
  private readonly api = inject(ManageDesignService);
  private readonly theme = inject(ThemeService);
  readonly state = inject(ManageDesignState);
  readonly themes = inject(ThemeState);
  readonly settings = inject(SettingsState);
  readonly keys = DESIGN_KEYS;
  readonly looks = LOOKS;
  readonly kinds = LOOK_KINDS;
  readonly fonts = FONTS;
  readonly hexColor = hexColor;
  readonly form = designForm(this.state.model, () => this.add());
  readonly colors = [
    { field: 'primary', label: 'manage.color-primary' },
    { field: 'secondary', label: 'manage.color-secondary' },
    { field: 'background', label: 'manage.color-background' },
  ] as const;
  readonly fontFields = [
    { field: 'fontBody', label: 'manage.font-body' },
    { field: 'fontHeading', label: 'manage.font-heading' },
  ] as const;

  /** Writes a typed code in full, so #abc becomes #aabbcc. */
  tidy(field: ColorField): void {
    const color = hexColor(this.state.model()[field]);
    if (color) {
      this.pickColor(field, color);
    }
  }

  pickColor(field: ColorField, color: string): void {
    this.form[field]().value.set(color);
  }

  text(key: TextKey): string {
    return this.site.text(key);
  }

  nameOf(option: ThemeOption): string {
    return option.name ?? this.text(`theme.${option.id}` as TextKey);
  }

  use(option: ThemeOption): void {
    this.theme.setTheme(option.id);
  }

  makeDefault(option: ThemeOption): void {
    void this.save({ [DESIGN_KEYS.default]: option.id });
  }

  /** The look of visitors who have not chosen their own. */
  showFirst(kind: LookKind, id: LookId): void {
    void this.save({ [LOOKS[kind].design]: id });
  }

  ask(option: ThemeOption): void {
    this.state.error.set('');
    this.state.deleting.set(option);
  }

  async remove(option: ThemeOption): Promise<void> {
    const design = this.themes.design();
    const entries: Record<string, string> = option.name
      ? { [DESIGN_KEYS.theme(option.id)]: '' }
      : {
          [DESIGN_KEYS.hidden]: [design[DESIGN_KEYS.hidden], option.id].filter(Boolean).join(','),
        };
    if (design[DESIGN_KEYS.default] === option.id) {
      entries[DESIGN_KEYS.default] = '';
    }
    if (await this.save(entries)) {
      this.state.deleting.set(null);
    }
  }

  restore(): void {
    void this.save({ [DESIGN_KEYS.hidden]: '' });
  }

  private async add(): Promise<void> {
    this.colors.forEach(({ field }) => this.tidy(field));
    const value = this.state.model();
    const id = Date.now().toString(36);
    const saved = await this.save({
      [DESIGN_KEYS.theme(id)]: JSON.stringify({ ...value, name: value.name.trim() }),
    });
    if (saved) {
      this.theme.setTheme(id);
      this.form().reset({ ...value, name: '' });
      this.state.status.set(this.text('design.saved'));
    }
  }

  private async save(entries: Record<string, string>): Promise<boolean> {
    this.state.busy.set(true);
    this.state.error.set('');
    this.state.status.set('');
    try {
      await firstValueFrom(this.api.save(entries));
      return true;
    } catch (error) {
      this.state.error.set(this.site.errorText(error as HttpErrorResponse));
      return false;
    } finally {
      this.state.busy.set(false);
    }
  }
}
