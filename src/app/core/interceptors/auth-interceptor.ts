import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../auth/services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);

  const token = auth.getToken();

  // Only add header if token exists and is not null
  if (token && token !== 'null' && token !== 'undefined') {
    req = req.clone({
      setHeaders: {
        token: `${token}`,
      },
    });
  }

  return next(req);
  // req = req.clone({
  //   setHeaders: {
  //     token: auth.getToken()!,
  //   },
  // });

  // return next(req);
};
