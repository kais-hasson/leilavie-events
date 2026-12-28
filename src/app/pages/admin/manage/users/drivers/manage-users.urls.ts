import { API_URLS } from '../../../../../config/urls';

/** The addresses this page uses. */
export const MANAGE_USERS_URLS = {
  api: {
    all: API_URLS.users.all,
    one: API_URLS.users.one,
    role: API_URLS.users.role,
    booking: API_URLS.users.booking,
  },
} as const;
