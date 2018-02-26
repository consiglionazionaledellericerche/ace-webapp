import { Injectable, Injector } from '@angular/core';
import { AuthService } from './auth.service';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';

import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/switchMap';
import 'rxjs/add/operator/mergeMap';
import 'rxjs/add/operator/take';
import 'rxjs/add/operator/catch';
import 'rxjs/add/observable/throw';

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
      return next.handle(req)
        .catch( (error: HttpErrorResponse) => {
          // this.apiMessageService.sendMessage(MessageType.ERROR, error.message);
          return Observable.throw(error);
        });
    }

    return authService.getRefreshedToken()
      .take(1)
      .switchMap( (token) => {
        const copiedReq = req.clone({
          headers: req.headers
            .set('Authorization', 'Bearer ' + token.access_token)
        });
        return next.handle(copiedReq);
      })
      .catch( (error: HttpErrorResponse) => {
        // this.apiMessageService.sendMessage(MessageType.ERROR, error.error.error_description);
        return Observable.throw(error);
      });
  }
}
