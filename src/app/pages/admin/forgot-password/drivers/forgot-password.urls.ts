import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const FORGOT_PASSWORD_URLS = {
  api: {
    forgotPassword: API_URLS.auth.forgotPassword,
  },
  page: {
    login: PAGE_URLS.login,
  },
} as const;
