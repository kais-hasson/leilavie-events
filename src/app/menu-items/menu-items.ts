import { TextKey } from '../config/content';
import { IconName } from '../config/icons';

export interface MenuItem {
  /** The page's address, and its section when the site is a single page. */
  id: string;
  title: TextKey;
  icon: IconName;
}

/** The menu of the site, in the order of the single page's sections. */
export const menuItems: MenuItem[] = [
  { id: 'home', title: 'menu.home', icon: 'home' },
  { id: 'our-services', title: 'menu.our-services', icon: 'sparkles' },
  { id: 'offers', title: 'menu.offers', icon: 'gift' },
  { id: 'appointment', title: 'menu.appointment', icon: 'calendar-days' },
  { id: 'about', title: 'menu.about', icon: 'information-circle' },
  { id: 'contact-us', title: 'menu.contact-us', icon: 'phone' },
];
