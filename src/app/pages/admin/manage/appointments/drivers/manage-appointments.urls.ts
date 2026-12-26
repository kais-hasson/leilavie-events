import { API_URLS } from '../../../../../config/urls';

/** The addresses this page uses. */
export const MANAGE_APPOINTMENTS_URLS = {
  api: {
    all: API_URLS.appointments.all,
    appointment: API_URLS.appointments.one,
  },
} as const;
