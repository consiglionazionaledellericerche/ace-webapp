import {Injectable, Injector} from '@angular/core';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse} from '@angular/common/http';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';
import {environment} from '../../../environments/environment';
import {BACKEND_PING, BackendStatusService, SERVIZIO_NON_DISPONIBILE} from './backend-status.service';

/**
 * Se una chiamata al backend fallisce perché il servizio non risponde, apre la pagina di cortesia
 * (invece del login o di una pagina vuota con messaggi di errore).
 * Considera solo le chiamate verso il gateway (api.url), non quelle verso il server di autenticazione.
 */
@Injectable()
export class BackendStatusInterceptor implements HttpInterceptor {

  constructor(private injector: Injector) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!this.isBackendRequest(request)) {
      return next.handle(request);
    }
    const status = this.injector.get(BackendStatusService);
    return next.handle(request).pipe(tap({
      next: event => {
        if (event instanceof HttpResponse && status.unavailable() && !request.context.get(BACKEND_PING)) {
          status.markAvailable();
        }
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && BackendStatusService.isDown(error) && !request.context.get(BACKEND_PING)) {
          const router = this.injector.get(Router);
          const current = router.url;
          status.markUnavailable(current && current !== '/' ? current : window.location.pathname + window.location.search);
          if (current.indexOf(SERVIZIO_NON_DISPONIBILE) === -1) {
            router.navigate(['/' + SERVIZIO_NON_DISPONIBILE]);
          }
        }
      }
    }));
  }

  private isBackendRequest(request: HttpRequest<any>): boolean {
    const base = (environment.zuul_uri || '').replace(/\/+$/, '');
    return !!base && request.url.startsWith(base);
  }
}
