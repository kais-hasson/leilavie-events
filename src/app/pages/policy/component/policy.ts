import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CookieButtons } from '../../../@shared/components/cookie-buttons/component/cookie-buttons';
import { EditableText } from '../../../@shared/components/editable-text/component/editable-text';
import { PolicyLinks } from '../../../@shared/components/policy-links/component/policy-links';
import { TopBar } from '../../../@shared/components/top-bar/component/top-bar';
import { TextKey } from '../../../config/content';
import { PAGE_URLS } from '../../../config/urls';
import { PreferencesService } from '../../../services/preferences.service';
import { SiteState } from '../../../state/site.state';

interface PolicyPage {
  title: TextKey;
  intro: TextKey;
  /** Shows the cookie choice, with buttons to change it. */
  choice: boolean;
  sections: { title: TextKey; text: TextKey }[];
}

const PAGES: Record<'cookies' | 'privacy', PolicyPage> = {
  cookies: {
    title: 'cookies.title',
    intro: 'cookies.intro',
    choice: true,
    sections: [
      { title: 'cookies.necessary-title', text: 'cookies.necessary-text' },
      { title: 'cookies.optional-title', text: 'cookies.optional-text' },
      { title: 'cookies.visits-title', text: 'cookies.visits-text' },
      { title: 'cookies.others-title', text: 'cookies.others-text' },
      { title: 'cookies.change-title', text: 'cookies.change-text' },
    ],
  },
  privacy: {
    title: 'privacy.title',
    intro: 'privacy.intro',
    choice: false,
    sections: [
      { title: 'privacy.collect-title', text: 'privacy.collect-text' },
      { title: 'privacy.use-title', text: 'privacy.use-text' },
      { title: 'privacy.share-title', text: 'privacy.share-text' },
      { title: 'privacy.keep-title', text: 'privacy.keep-text' },
      { title: 'privacy.rights-title', text: 'privacy.rights-text' },
    ],
  },
};

/** The cookie policy and the privacy policy; the route says which. */
@Component({
  imports: [CookieButtons, EditableText, PolicyLinks, RouterLink, TopBar],
  selector: 'app-policy',
  styleUrl: './policy.scss',
  templateUrl: './policy.html',
})
export class Policy {
  readonly urls = PAGE_URLS;
  readonly site = inject(SiteState);
  readonly page = PAGES[inject(ActivatedRoute).snapshot.data['policy'] as keyof typeof PAGES];
  private readonly preferences = inject(PreferencesService);
  readonly choice = computed(
    () => `cookies.choice-${this.preferences.choice() ?? 'none'}` as const,
  );
}
