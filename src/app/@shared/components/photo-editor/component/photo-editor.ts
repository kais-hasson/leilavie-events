import { Component, computed, inject, input } from '@angular/core';
import { EditorState } from '../../../../state/editor.state';
import { SiteState } from '../../../../state/site.state';
import { Modal } from '../../modal/component/modal';
import { PhotoAdd } from '../../photo-add/component/photo-add';
import { PhotoCard } from '../../photo-card/component/photo-card';

@Component({
  imports: [Modal, PhotoAdd, PhotoCard],
  selector: 'app-photo-editor',
  styleUrl: './photo-editor.scss',
  templateUrl: './photo-editor.html',
})
export class PhotoEditor {
  readonly editor = inject(EditorState);
  readonly site = inject(SiteState);
  readonly slots = input.required<readonly string[] | 'slider'>();
  readonly shown = computed(() => {
    const slots = this.slots();
    return slots === 'slider' ? this.site.sliderSlots() : slots;
  });
}
