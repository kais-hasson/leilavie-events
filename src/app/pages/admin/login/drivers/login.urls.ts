import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const LOGIN_URLS = {
  api: {
    login: API_URLS.auth.login,
  },
  page: {
    forgotPassword: PAGE_URLS.forgotPassword,
    signup: PAGE_URLS.signup,
  },
} as const;
