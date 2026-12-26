import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const VERIFY_EMAIL_URLS = {
  api: {
    verifyEmail: API_URLS.auth.verifyEmail,
  },
  page: {
    account: PAGE_URLS.account,
  },
} as const;
