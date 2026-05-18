import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Notification } from '../services/notification';
export const catchErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(Notification);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      let friendlyMessage = 'An unexpected error occurred inside Arena';

      if (error.status === 0) {
        friendlyMessage = ' Cannot connect to server. No internet connection.';
      } else if (error.status === 401) {
        friendlyMessage = ' Session expired. Redirecting to login...';
        router.navigate(['/Login']);
      } else if (error.status === 404) {
        friendlyMessage = ' Requested resource not found (404).';
      } else if (error.status === 500) {
        friendlyMessage = ' Internal server error (500). Please try again later.';
      }

      notificationService.add(friendlyMessage);

      return throwError(() => error);
    }),
  );
};
