import { API_URLS } from '../../../../../config/urls';

/** The addresses this page uses. */
export const MANAGE_PRIVILEGES_URLS = {
  api: {
    all: API_URLS.permissions.all,
    role: API_URLS.permissions.role,
    users: API_URLS.users.all,
    user: API_URLS.users.permissions,
  },
} as const;
