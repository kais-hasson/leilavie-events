import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { LinkIcon } from '../config/contact-links';
import { TextKey } from '../config/content';
import { PAGE_URLS } from '../config/urls';
import { menuItems } from '../menu-items/menu-items';
import { SiteState } from '../state/site.state';
import { linkAddress } from '../utils/link-address';

/** The contact icons that lead to a profile of the business. */
const PROFILES: readonly LinkIcon[] = ['instagram', 'facebook', 'tiktok', 'youtube'];

interface SeoPage {
  title: string;
  description: string;
  /** The address search engines should show; missing on pages they should leave out. */
  path?: string;
}

const POLICIES: Record<string, { title: TextKey; description: TextKey }> = {
  [PAGE_URLS.cookies]: { title: 'cookies.title', description: 'cookies.intro' },
  [PAGE_URLS.privacy]: { title: 'privacy.title', description: 'privacy.intro' },
};

/** What search engines and link previews read: title, description, address and business data. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly site = inject(SiteState);
  private readonly path = signal('');

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.path.set(event.urlAfterRedirects.split(/[?#]/)[0]);
      }
    });
    effect(() => {
      if (this.path()) {
        this.apply(this.page(this.path()));
      }
    });
  }

  private brand(): string {
    return `${this.site.text('brand.name')} Events`;
  }

  private page(path: string): SeoPage {
    const description = this.site.text('seo.description');
    const policy = POLICIES[path];
    if (policy) {
      return {
        title: `${this.site.text(policy.title)} | ${this.brand()}`,
        description: this.site.text(policy.description),
        path,
      };
    }
    const id = path.slice(1) || 'home';
    const item = menuItems.find((menuItem) => menuItem.id === id);
    if (!item) {
      return { title: this.brand(), description };
    }
    // The site is a single page until the visitor changes it, so every part has the same content.
    return {
      title:
        id === 'home'
          ? `${this.brand()} | ${this.site.text('seo.title')}`
          : `${this.site.text(item.title)} | ${this.brand()}`,
      description,
      path: '/',
    };
  }

  private apply({ title, description, path }: SeoPage): void {
    const image = `${environment.siteUrl}/assets/img/share.jpg`;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: path ? 'index, follow' : 'noindex' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: this.brand() });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    const canonical = this.document.head.querySelector('link[rel="canonical"]');
    const data = this.document.getElementById('business-data');
    if (!path) {
      canonical?.remove();
      data?.remove();
      this.meta.removeTag('property="og:url"');
      return;
    }
    const url = environment.siteUrl + path;
    this.meta.updateTag({ property: 'og:url', content: url });
    const link = canonical ?? this.document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    this.document.head.appendChild(link);

    const script = data ?? this.document.createElement('script');
    script.id = 'business-data';
    script.setAttribute('type', 'application/ld+json');
    // Texts are editable, so none may close the script.
    script.textContent = JSON.stringify(this.business(image)).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }

  private business(image: string) {
    const phone = /\+?\d[\d\s().-]{6,}\d/.exec(this.site.text('contact.phone'))?.[0];
    const profiles = this.site
      .contactLinks()
      .filter(({ icon }) => PROFILES.includes(icon))
      .map(({ address }) => (linkAddress(address) ?? '').split('?')[0])
      .filter((url) => url.startsWith('http'));
    return {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: this.brand(),
      description: this.site.text('seo.description'),
      url: `${environment.siteUrl}/`,
      image,
      telephone: phone,
      address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' },
      areaServed: { '@type': 'State', name: this.site.text('home.area-name') },
      sameAs: profiles,
      makesOffer: this.site.catalog('services').map(({ title }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: title },
      })),
    };
  }
}
