// src/app/core/interceptors/error-interceptor.ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export const errorInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<any> => {
  return next(req).pipe(
    catchError(err => {
      console.error('Erreur HTTP capturée :', err);
      return throwError(() => err);
    })
  );
};
