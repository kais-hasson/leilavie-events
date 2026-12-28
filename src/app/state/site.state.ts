import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { LINKS_KEY, STARTING_LINKS, isContactLink } from '../config/contact-links';
import { PHOTOS, STARTING_SERVICES, TEXTS, TextKey } from '../config/content';
import { STARTING_TAXES, TAXES_KEY, isTax } from '../config/taxes';
import { API_URLS } from '../config/urls';
import { CatalogItem, CatalogKind } from '../models/models';
import { CatalogService } from '../services/catalog.service';
import { ContentService } from '../services/content.service';
import { PhotosService } from '../services/photos.service';
import { linkAddress } from '../utils/link-address';
import { savedList } from '../utils/saved-list';

const SLIDER_PHOTOS = PHOTOS.filter(({ slot }) => slot.startsWith('hero-')).length;

/** The editable parts of the site: texts, photos, services and offers. */
@Injectable({ providedIn: 'root' })
export class SiteState {
  private readonly contentApi = inject(ContentService);
  private readonly photosApi = inject(PhotosService);
  private readonly catalogApi = inject(CatalogService);

  private readonly texts = signal<Record<string, string> | null>(null);
  private readonly photos = signal<Record<string, number>>({});
  private readonly items = {
    services: signal<CatalogItem[]>(
      STARTING_SERVICES.map(({ id, title, description }) => ({ id, title, description })),
    ),
    offers: signal<CatalogItem[]>([]),
  };

  /** The design texts (see DESIGN_KEYS); null until the API answered. */
  readonly design = computed(() => {
    const texts = this.texts();
    return (
      texts &&
      Object.fromEntries(Object.entries(texts).filter(([key]) => key.startsWith('design.')))
    );
  });

  /** The icons next to the contact details, in order. */
  readonly contactLinks = computed(() =>
    savedList(this.texts()?.[LINKS_KEY], isContactLink, STARTING_LINKS),
  );

  /** The taxes to choose from; the first is the default. */
  readonly taxes = computed(() => savedList(this.texts()?.[TAXES_KEY], isTax, STARTING_TAXES));

  /** The slider's photos: the built-in places, then the ones an admin added. */
  readonly sliderSlots = computed(() => {
    const added = Object.keys(this.photos())
      .map((slot) => Number(/^hero-(\d+)$/.exec(slot)?.[1] ?? 0))
      .filter((number) => number > SLIDER_PHOTOS)
      .sort((a, b) => a - b);
    return [...Array.from({ length: SLIDER_PHOTOS }, (_, i) => i + 1), ...added].map(
      (n) => `hero-${n}`,
    );
  });

  /** If the API is down, the built-in content stays on screen. */
  load(): void {
    const ignore = () => undefined;
    this.loadTexts().subscribe({ error: ignore });
    this.loadPhotos().subscribe({ error: ignore });
    this.loadItems('services').subscribe({ error: ignore });
    this.loadItems('offers').subscribe({ error: ignore });
  }

  text(key: TextKey): string {
    return this.texts()?.[key] ?? TEXTS[key][1];
  }

  /** A text that holds an address, as a link: an email address gets its mailto:. */
  link(key: TextKey): string {
    return linkAddress(this.text(key)) ?? '#';
  }

  lines(key: TextKey): string[] {
    return this.text(key).split('\n');
  }

  photo(slot: string): string {
    const version = this.photos()[slot];
    if (version) {
      return `${API_URLS.photos.one(slot)}?v=${version}`;
    }
    return (
      PHOTOS.find((photo) => photo.slot === slot)?.fallback ??
      STARTING_SERVICES.find((service) => slot === `item-${service.id}`)?.photo ??
      '/assets/img/li.jpg'
    );
  }

  /**
   * The places of an item's photos: `item-<id>`, then the added ones, oldest first. An item
   * without photos has only the first place, which shows a built-in photo.
   */
  itemSlots(id: string): string[] {
    const first = `item-${id}`;
    const added = Object.keys(this.photos())
      .filter((slot) => slot.startsWith(`${first}-`))
      .sort((a, b) => Number(a.slice(first.length + 1)) - Number(b.slice(first.length + 1)));
    return this.hasUpload(first) || !added.length ? [first, ...added] : added;
  }

  /** The photo on an item's card. */
  itemPhoto(id: string): string {
    return this.photo(this.itemSlots(id)[0]);
  }

  /** The name of a photo's place. */
  photoLabel(slot: string): string {
    const number = /^hero-(\d+)$/.exec(slot)?.[1];
    return (
      PHOTOS.find((photo) => photo.slot === slot)?.label ??
      (number ? `${this.text('photos.slider')} ${number}` : '')
    );
  }

  /** Added photos can be deleted; other places go back to their built-in photo. */
  isAdded(slot: string): boolean {
    return (
      !PHOTOS.some((photo) => photo.slot === slot) &&
      !STARTING_SERVICES.some((service) => slot === `item-${service.id}`)
    );
  }

  /** How many photos were uploaded. */
  readonly photoCount = computed(() => Object.keys(this.photos()).length);

  hasUpload(slot: string): boolean {
    return slot in this.photos();
  }

  catalog(kind: CatalogKind): CatalogItem[] {
    return this.items[kind]();
  }

  loadTexts() {
    return this.contentApi.getAll().pipe(tap((texts) => this.texts.set(texts)));
  }

  loadPhotos() {
    return this.photosApi.getAll().pipe(tap((photos) => this.photos.set(photos)));
  }

  loadItems(kind: CatalogKind) {
    return this.catalogApi.getAll(kind).pipe(tap((items) => this.items[kind].set(items)));
  }

  /** A message for a failed request; `byStatus` gives page-specific ones. */
  errorText(error: HttpErrorResponse, byStatus: Record<number, TextKey> = {}): string {
    if (error.status === 0 || error.status >= 500) {
      return this.text('error.unavailable');
    }
    const key = byStatus[error.status] ?? (error.status === 429 ? 'error.too-many' : undefined);
    if (key) {
      return this.text(key);
    }
    const message = error.error?.message;
    return (Array.isArray(message) ? message.join('. ') : message) ?? this.text('error.generic');
  }
}
