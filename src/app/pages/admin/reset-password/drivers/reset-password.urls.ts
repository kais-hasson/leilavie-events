import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const RESET_PASSWORD_URLS = {
  api: {
    resetPassword: API_URLS.auth.resetPassword,
  },
  page: {
    login: PAGE_URLS.login,
  },
} as const;
