export const environment = {
  production: true,
  // Same origin, so the session cookie is sent: the SSR server forwards /api to apiServer.
  apiUrl: '/api/v1',
  // The live API. The API_URL environment variable overrides it.
  apiServer: 'https://leilavie-events-api.vercel.app',
};
