import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const SIGNUP_URLS = {
  api: {
    signup: API_URLS.auth.signup,
  },
  page: {
    login: PAGE_URLS.login,
  },
} as const;
