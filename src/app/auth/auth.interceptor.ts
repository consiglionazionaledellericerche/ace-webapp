
import {throwError as observableThrowError,  Observable } from 'rxjs';

import {switchMap, take, catchError} from 'rxjs/operators';
import { Injectable, Injector } from '@angular/core';
import { AuthService } from './auth.service';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';






import {ApiMessageService, MessageType} from '../core/api-message.service';
import {ConfigService} from '../core/config.service';


@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private inj: Injector,
              private apiMessageService: ApiMessageService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // Le richieste di config non devono essere intercettate
    if (req.url.indexOf(ConfigService.CONFIG_URL) >= 0) {
      return next.handle(req);
    }

    // Le richieste di token / refresh token non devono essere intercettate
    if (req.url.indexOf(ConfigService.URL_OAUTH) >= 0) {
      return next.handle(req);
    }

    const authService = this.inj.get(AuthService);

    if (!authService.isAuthenticated()) {
      return next.handle(req).pipe(
        catchError( (error: HttpErrorResponse) => {
          // this.apiMessageService.sendMessage(MessageType.ERROR, error.message);
          return observableThrowError(error);
        }));
    }

    return authService.getRefreshedToken().pipe(
      take(1),
      switchMap( (token) => {
        const copiedReq = req.clone({
          headers: req.headers
            .set('Authorization', 'Bearer ' + token.access_token)
        });
        return next.handle(copiedReq);
      }),
      catchError( (error: HttpErrorResponse) => {
        // this.apiMessageService.sendMessage(MessageType.ERROR, error.error.error_description);
        return observableThrowError(error);
      }),);
  }
}
