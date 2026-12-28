/** The icons to choose from: files in public/assets/logos, and their names. */
export const LINK_ICONS = {
  instagram: 'Instagram',
  email: 'Email',
  phone: 'Phone',
  whatsapp: 'WhatsApp',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  location: 'Location',
  website: 'Website',
} as const;

export type LinkIcon = keyof typeof LINK_ICONS;

/** An icon next to the contact details. Without an address it is not shown. */
export interface ContactLink {
  icon: LinkIcon;
  address: string;
}

/** The text that holds the links, as JSON. The API allows 2000 characters. */
export const LINKS_KEY = 'contact.links';
export const MAX_LINKS = 8;
export const MAX_ADDRESS = 200;

export const isContactLink = ({ icon, address }: ContactLink) =>
  Object.hasOwn(LINK_ICONS, icon) && typeof address === 'string';

export const STARTING_LINKS: readonly ContactLink[] = [
  {
    icon: 'instagram',
    address: 'https://www.instagram.com/leilavie.events?stkn=bTI0aWtuNWJkNml0',
  },
  { icon: 'email', address: '' },
];
