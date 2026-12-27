import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type CookieChoice = 'accepted' | 'declined';

const CHOICE_STORAGE_KEY = 'leilavie-cookies';
const VISIT_STORAGE_KEY = 'leilavie-visit';

/**
 * What the browser remembers of the site's look. It is saved only once the visitor accepts; until
 * then it lasts as long as the page.
 */
@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  /** Every preference in use, to save on "accept" and to delete on "decline". */
  private readonly values = new Map<string, string>();
  private readonly chosen = signal<CookieChoice | null>(this.storedChoice());
  /** Null until the visitor chooses. */
  readonly choice = this.chosen.asReadonly();

  read(key: string): string {
    const value = this.stored(key) || this.values.get(key) || '';
    this.values.set(key, value);
    return value;
  }

  write(key: string, value: string): void {
    this.values.set(key, value);
    if (this.chosen() === 'accepted') {
      this.store(key, value);
    }
  }

  /**
   * Whether this browser has not been here on this day. It notes the day, and nothing else, unless
   * the visitor declined; then nobody can tell and the answer is no.
   */
  isFirstVisit(day: string): boolean {
    if (this.chosen() === 'declined' || this.read(VISIT_STORAGE_KEY) === day) {
      return false;
    }
    this.values.set(VISIT_STORAGE_KEY, day);
    this.store(VISIT_STORAGE_KEY, day);
    return true;
  }

  choose(choice: CookieChoice): void {
    this.chosen.set(choice);
    this.store(CHOICE_STORAGE_KEY, choice);
    this.values.forEach((value, key) => this.store(key, choice === 'accepted' ? value : ''));
  }

  private storedChoice(): CookieChoice | null {
    const stored = this.stored(CHOICE_STORAGE_KEY);
    return stored === 'accepted' || stored === 'declined' ? stored : null;
  }

  private stored(key: string): string {
    try {
      return (this.isBrowser && localStorage.getItem(key)) || '';
    } catch {
      /* localStorage unavailable (e.g. private mode) */
      return '';
    }
  }

  /** An empty value is deleted. */
  private store(key: string, value: string): void {
    try {
      if (this.isBrowser && value) {
        localStorage.setItem(key, value);
      } else if (this.isBrowser) {
        localStorage.removeItem(key);
      }
    } catch {
      /* localStorage unavailable (e.g. private mode) */
    }
  }
}
