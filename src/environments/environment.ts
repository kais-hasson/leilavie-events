export const environment = {
  production: true,
  // Same origin, so the session cookie is sent: the SSR server forwards /api to API_URL.
  apiUrl: '/api/v1',
};
