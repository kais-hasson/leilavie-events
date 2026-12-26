import { PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const ACCOUNT_LINKS_URLS = {
  page: {
    account: PAGE_URLS.account,
    login: PAGE_URLS.login,
    manage: PAGE_URLS.manage,
    signup: PAGE_URLS.signup,
  },
} as const;
