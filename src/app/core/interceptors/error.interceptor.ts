import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(error => {
      console.error(`[TALOS API Error] ${req.method} ${req.url}:`, error);
      return throwError(() => error);
    })
  );
};
