import { API_URLS, PAGE_URLS } from '../../../config/urls';

/** The addresses this page uses. */
export const ACCOUNT_URLS = {
  api: {
    me: API_URLS.auth.me,
    mine: API_URLS.appointments.mine,
    appointment: API_URLS.appointments.one,
    resendVerification: API_URLS.auth.resendVerification,
  },
  page: {
    appointment: PAGE_URLS.appointment,
    home: PAGE_URLS.home,
  },
} as const;
