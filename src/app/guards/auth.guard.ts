import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { PAGE_URLS } from '../config/urls';
import { AuthState } from '../state/auth.state';

/** Employees, managers and admins. */
export const staffGuard: CanActivateFn = () => {
  const router = inject(Router);
  const auth = inject(AuthState);
  return auth.refresh().pipe(
    map(() => auth.isStaff() || router.createUrlTree(['/'])),
    catchError(() =>
      of(router.createUrlTree([PAGE_URLS.login], { queryParams: { returnUrl: PAGE_URLS.manage } })),
    ),
  );
};

/** Only signed-out visitors. */
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);
  return inject(AuthState)
    .refresh()
    .pipe(
      map(() => router.createUrlTree(['/'])),
      catchError(() => of(true)),
    );
};

/** Anyone signed in. */
export const signedInGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  return inject(AuthState)
    .refresh()
    .pipe(
      map(() => true),
      catchError(() =>
        of(router.createUrlTree([PAGE_URLS.login], { queryParams: { returnUrl: state.url } })),
      ),
    );
};
