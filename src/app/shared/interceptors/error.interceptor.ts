import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Сталася невідома помилка!';
      if (error.error instanceof ErrorEvent) {
        
        errorMessage = `Помилка: ${error.error.message}`;
      } else {
        
        if (error.status === 0) {
          errorMessage = 'Відсутнє з\'єднання з сервером';
        } else {
          switch (error.status) {
            case 404:
              errorMessage = 'Ресурс не знайдено (404)';
              break;
            case 500:
              errorMessage = 'Внутрішня помилка сервера (500)';
              break;
            default:
              errorMessage = `Помилка ${error.status}: ${error.message}`;
          }
        }
      }

      alert(errorMessage);

      return throwError(() => error);
    })
  );
};