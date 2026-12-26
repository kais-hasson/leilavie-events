import { inject } from '@angular/core';
import { CanMatchFn, Routes } from '@angular/router';
import { LeilavieLayout } from './pages/layouts/leilavie-layout/component/leilavie-layout';
import { Layout } from './pages/layouts/component/layout';
import { SettingsState } from './state/settings.state';
import { guestGuard, signedInGuard, staffGuard } from './guards/auth.guard';

const publicLayout: CanMatchFn = () => inject(SettingsState).layout() === 'public';
const leilavieLayout: CanMatchFn = () => inject(SettingsState).layout() === 'leilavie';

export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [staffGuard],
    loadComponent: () => import('./pages/admin/manage/component/manage').then(m => m.Manage),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/admin/login/component/login').then(m => m.Login),
  },
  {
    path: 'signup',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/admin/signup/component/signup').then(m => m.Signup),
  },
  {
    path: 'account',
    canActivate: [signedInGuard],
    loadComponent: () => import('./pages/account/component/account').then(m => m.Account),
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/admin/forgot-password/component/forgot-password').then(m => m.ForgotPassword),
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./pages/admin/reset-password/component/reset-password').then(m => m.ResetPassword),
  },
  {
    path: 'verify-email',
    loadComponent: () => import('./pages/admin/verify-email/component/verify-email').then(m => m.VerifyEmail),
  },
  { path: 'admin/login', redirectTo: 'login' },
  { path: 'admin/signup', redirectTo: 'signup' },
{
    path: '',
    component: Layout,
    children: [
      {
      path: '',
      canMatch: [publicLayout],
        loadComponent: () => import('./pages/public-layout-components/home/component/home').then(m => m.Home)
    },
      {
      path: '',
      canMatch: [leilavieLayout],
        loadComponent: () => import('./pages/leilavie-layout-component/leilavie-home/component/leilavie-home').then(m => m.LeilavieHome)
    },
      {
      path: 'home',
      canMatch: [publicLayout],
        loadComponent: () => import('./pages/public-layout-components/home/component/home').then(m => m.Home)
    },
      {
      path: 'home',
      canMatch: [leilavieLayout],
        loadComponent: () => import('./pages/leilavie-layout-component/leilavie-home/component/leilavie-home').then(m => m.LeilavieHome)
    },
      {
      path:"about",
       canMatch: [publicLayout],
      loadComponent: () => import('./pages/public-layout-components/about/component/about').then(m => m.About)
    },
      {
      path:"appointment",
       canMatch: [publicLayout],
      loadComponent: () => import('./pages/public-layout-components/appointment/component/appointment').then(m => m.Appointment)
    },{
      path:"our-services",
       canMatch: [publicLayout],
      loadComponent: () => import('./pages/public-layout-components/our-services/component/our-services').then(m => m.OurServices)
    },{
      path: 'offers',
      canMatch: [publicLayout],
      loadComponent: () => import('./pages/public-layout-components/offers/component/offers').then(m => m.Offers)
    },{
      path:"contact-us",
       canMatch: [publicLayout],
      loadComponent: () => import('./pages/public-layout-components/contact-us/component/contact-us').then(m => m.ContactUs)
    },
      {
      path:"about",
       canMatch: [leilavieLayout],
      loadComponent: () => import('./pages/leilavie-layout-component/leilavie-about/component/leilavie-about').then(m => m.LeilavieAbout)
    },
      {
      path:"appointment",
       canMatch: [leilavieLayout],
      loadComponent: () => import('./pages/leilavie-layout-component/leilavie-appointment/component/leilavie-appointment').then(m => m.LeilavieAppointment)
    },{
      path:"our-services",
       canMatch: [leilavieLayout],
      loadComponent: () => import('./pages/leilavie-layout-component/leilavie-our-services/component/leilavie-our-services').then(m => m.LeilavieOurServices)
    },{
      path: 'offers',
      canMatch: [leilavieLayout],
      loadComponent: () => import('./pages/leilavie-layout-component/leilavie-offers/component/leilavie-offers').then(m => m.LeilavieOffers)
    },{
      path:"contact-us",
       canMatch: [leilavieLayout],
      loadComponent: () => import('./pages/leilavie-layout-component/leilavie-contact-us/component/leilavie-contact-us').then(m => m.LeilavieContactUs)
    },
    ],
  },
  {
    path: 'Leilavie',
    component: LeilavieLayout,
    children: [
   
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/component/not-found').then(m => m.NotFound),
  },
];
