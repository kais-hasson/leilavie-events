import { API_URLS, PAGE_URLS } from '../../../../config/urls';

/** The addresses this page uses. */
export const APPOINTMENT_CALENDAR_URLS = {
  api: {
    mine: API_URLS.appointments.mine,
    request: API_URLS.appointments.all,
    appointment: API_URLS.appointments.one,
  },
  page: {
    login: PAGE_URLS.login,
  },
} as const;
