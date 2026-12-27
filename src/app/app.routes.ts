import { inject } from '@angular/core';
import { CanMatchFn, Routes } from '@angular/router';
import { SettingsState } from './state/settings.state';
import { guestGuard, signedInGuard, staffGuard } from './guards/auth.guard';

const publicLayout: CanMatchFn = () => inject(SettingsState).layout() === 'public';
const leilavieLayout: CanMatchFn = () => inject(SettingsState).layout() === 'leilavie';
const studioLayout: CanMatchFn = () => inject(SettingsState).layout() === 'studio';

export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [staffGuard],
    loadComponent: () => import('./pages/admin/manage/component/manage').then((m) => m.Manage),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/admin/login/component/login').then((m) => m.Login),
  },
  {
    path: 'signup',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/admin/signup/component/signup').then((m) => m.Signup),
  },
  {
    path: 'account',
    canActivate: [signedInGuard],
    loadComponent: () => import('./pages/account/component/account').then((m) => m.Account),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./pages/admin/forgot-password/component/forgot-password').then(
        (m) => m.ForgotPassword,
      ),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./pages/admin/reset-password/component/reset-password').then((m) => m.ResetPassword),
  },
  {
    path: 'verify-email',
    loadComponent: () =>
      import('./pages/admin/verify-email/component/verify-email').then((m) => m.VerifyEmail),
  },
  {
    path: 'cookies',
    data: { policy: 'cookies' },
    loadComponent: () => import('./pages/policy/component/policy').then((m) => m.Policy),
  },
  {
    path: 'privacy',
    data: { policy: 'privacy' },
    loadComponent: () => import('./pages/policy/component/policy').then((m) => m.Policy),
  },
  { path: 'admin/login', redirectTo: 'login' },
  { path: 'admin/signup', redirectTo: 'signup' },
  // Only the chosen layout is downloaded.
  {
    path: '',
    canMatch: [leilavieLayout],
    loadComponent: () =>
      import('./pages/layouts/leilavie-layout/component/leilavie-layout').then(
        (m) => m.LeilavieLayout,
      ),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-home/component/leilavie-home').then(
            (m) => m.LeilavieHome,
          ),
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-home/component/leilavie-home').then(
            (m) => m.LeilavieHome,
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-about/component/leilavie-about').then(
            (m) => m.LeilavieAbout,
          ),
      },
      {
        path: 'appointment',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-appointment/component/leilavie-appointment').then(
            (m) => m.LeilavieAppointment,
          ),
      },
      {
        path: 'our-services',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-our-services/component/leilavie-our-services').then(
            (m) => m.LeilavieOurServices,
          ),
      },
      {
        path: 'offers',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-offers/component/leilavie-offers').then(
            (m) => m.LeilavieOffers,
          ),
      },
      {
        path: 'contact-us',
        loadComponent: () =>
          import('./pages/leilavie-layout-component/leilavie-contact-us/component/leilavie-contact-us').then(
            (m) => m.LeilavieContactUs,
          ),
      },
    ],
  },
  {
    path: '',
    canMatch: [publicLayout],
    loadComponent: () =>
      import('./pages/layouts/public-layout/component/public-layout').then((m) => m.PublicLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/public-layout-components/home/component/home').then((m) => m.Home),
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/public-layout-components/home/component/home').then((m) => m.Home),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/public-layout-components/about/component/about').then((m) => m.About),
      },
      {
        path: 'appointment',
        loadComponent: () =>
          import('./pages/public-layout-components/appointment/component/appointment').then(
            (m) => m.Appointment,
          ),
      },
      {
        path: 'our-services',
        loadComponent: () =>
          import('./pages/public-layout-components/our-services/component/our-services').then(
            (m) => m.OurServices,
          ),
      },
      {
        path: 'offers',
        loadComponent: () =>
          import('./pages/public-layout-components/offers/component/offers').then((m) => m.Offers),
      },
      {
        path: 'contact-us',
        loadComponent: () =>
          import('./pages/public-layout-components/contact-us/component/contact-us').then(
            (m) => m.ContactUs,
          ),
      },
    ],
  },
  {
    path: '',
    canMatch: [studioLayout],
    loadComponent: () =>
      import('./pages/layouts/studio-layout/component/studio-layout').then((m) => m.StudioLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-home/component/studio-home').then(
            (m) => m.StudioHome,
          ),
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-home/component/studio-home').then(
            (m) => m.StudioHome,
          ),
      },
      {
        path: 'our-services',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-our-services/component/studio-our-services').then(
            (m) => m.StudioOurServices,
          ),
      },
      {
        path: 'offers',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-offers/component/studio-offers').then(
            (m) => m.StudioOffers,
          ),
      },
      {
        path: 'appointment',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-appointment/component/studio-appointment').then(
            (m) => m.StudioAppointment,
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-about/component/studio-about').then(
            (m) => m.StudioAbout,
          ),
      },
      {
        path: 'contact-us',
        loadComponent: () =>
          import('./pages/studio-layout-components/studio-contact-us/component/studio-contact-us').then(
            (m) => m.StudioContactUs,
          ),
      },
    ],
  },
  {
    path: 'Leilavie',
    loadComponent: () =>
      import('./pages/layouts/leilavie-layout/component/leilavie-layout').then(
        (m) => m.LeilavieLayout,
      ),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/component/not-found').then((m) => m.NotFound),
  },
];
