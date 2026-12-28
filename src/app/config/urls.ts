import { environment } from '../../environments/environment';

const api = environment.apiUrl;

/** Every address of the API. */
export const API_URLS = {
  auth: {
    signup: `${api}/auth/signup`,
    login: `${api}/auth/login`,
    logout: `${api}/auth/logout`,
    me: `${api}/auth/me`,
    forgotPassword: `${api}/auth/forgot-password`,
    resetPassword: `${api}/auth/reset-password`,
    verifyEmail: `${api}/auth/verify-email`,
    resendVerification: `${api}/auth/verify-email/resend`,
  },
  appointments: {
    all: `${api}/appointments`,
    mine: `${api}/appointments/mine`,
    one: (id: string) => `${api}/appointments/${id}`,
  },
  content: `${api}/content`,
  photos: {
    all: `${api}/photos`,
    one: (slot: string) => `${api}/photos/${slot}`,
  },
  catalog: {
    all: (kind: 'services' | 'offers') => `${api}/${kind}`,
    one: (kind: 'services' | 'offers', id: string) => `${api}/${kind}/${id}`,
  },
  finances: {
    all: `${api}/finances`,
    one: (id: string) => `${api}/finances/${id}`,
  },
  visits: `${api}/visits`,
  users: {
    all: `${api}/users`,
    one: (id: string) => `${api}/users/${id}`,
    role: (id: string) => `${api}/users/${id}/role`,
    permissions: (id: string) => `${api}/users/${id}/permissions`,
    booking: (id: string) => `${api}/users/${id}/booking`,
  },
  permissions: {
    all: `${api}/permissions`,
    role: (role: string) => `${api}/permissions/roles/${role}`,
  },
} as const;

/** Every page of the site, for links made in code. Route paths are these without the slash. */
export const PAGE_URLS = {
  home: '/home',
  about: '/about',
  ourServices: '/our-services',
  offers: '/offers',
  contactUs: '/contact-us',
  appointment: '/appointment',
  account: '/account',
  manage: '/admin',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  cookies: '/cookies',
  privacy: '/privacy',
} as const;
