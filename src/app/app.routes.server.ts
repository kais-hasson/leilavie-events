import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // These depend on the visitor's session cookie, so render them in the browser.
  { path: 'admin', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },
  { path: 'login', renderMode: RenderMode.Client },
  { path: 'signup', renderMode: RenderMode.Client },
  { path: 'account', renderMode: RenderMode.Client },
  { path: 'forgot-password', renderMode: RenderMode.Client },
  { path: 'reset-password', renderMode: RenderMode.Client },
  { path: 'verify-email', renderMode: RenderMode.Client },
  ...[
    '',
    'home',
    'about',
    'appointment',
    'our-services',
    'offers',
    'contact-us',
    'Leilavie',
    'cookies',
    'privacy',
  ].map((path): ServerRoute => ({ path, renderMode: RenderMode.Prerender })),
  // The "page not found" page, with the status search engines need to leave it out.
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
