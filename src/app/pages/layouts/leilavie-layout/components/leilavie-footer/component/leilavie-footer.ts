import { Component } from '@angular/core';
import { EditableText } from '../../../../../../@shared/components/editable-text/component/editable-text';
import { SocialLinks } from '../../../../../../@shared/components/social-links/component/social-links';

@Component({
  imports: [EditableText, SocialLinks],
  selector: 'app-leilavie-footer',
  styleUrl: './leilavie-footer.scss',
  templateUrl: './leilavie-footer.html',
})
export class LeilavieFooter {}
