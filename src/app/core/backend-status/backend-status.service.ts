import {Injectable, signal} from '@angular/core';
import {HttpContextToken, HttpErrorResponse} from '@angular/common/http';

/** Richieste di verifica fatte dalla pagina di cortesia: non devono riattivare il reindirizzamento. */
export const BACKEND_PING = new HttpContextToken<boolean>(() => false);

/** Percorso della pagina di cortesia. */
export const SERVIZIO_NON_DISPONIBILE = 'servizio-non-disponibile';

/**
 * Stato del backend (gateway + ace-service).
 * È volutamente senza dipendenze (né HttpClient né Router) per poter essere usato dagli interceptor HTTP
 * senza dipendenze circolari.
 */
@Injectable({providedIn: 'root'})
export class BackendStatusService {

  /** true quando l'ultima chiamata al backend è fallita perché il servizio non risponde */
  readonly unavailable = signal(false);

  /** pagina da riaprire quando il servizio torna disponibile */
  returnUrl = '/';

  /**
   * Errori che indicano un backend non raggiungibile: rete/gateway giù (status 0), 502/503/504 dal proxy
   * e l'eccezione Zuul "GENERAL" (servizio a valle non raggiungibile).
   * 401/403/404/400 e gli altri 500 NON lo sono: il backend ha risposto.
   */
  static isDown(error: HttpErrorResponse): boolean {
    if (!error) {
      return false;
    }
    if (error.status === 0 || error.status === 502 || error.status === 503 || error.status === 504) {
      return true;
    }
    return error.status >= 500 && BackendStatusService.isZuulGeneral(error.error);
  }

  /**
   * Risposta di Zuul quando il servizio a valle non è raggiungibile: message "GENERAL".
   * Il campo "exception" (ZuulException) c'è solo se il gateway ha server.error.include-exception attivo,
   * quindi non lo si richiede.
   */
  static isZuulGeneral(body: any): boolean {
    if (!body) {
      return false;
    }
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        return false;
      }
    }
    return typeof body === 'object' && body.message === 'GENERAL';
  }

  markUnavailable(returnUrl?: string): void {
    if (returnUrl && returnUrl.indexOf(SERVIZIO_NON_DISPONIBILE) === -1 && returnUrl.indexOf('auth/signin') === -1) {
      this.returnUrl = returnUrl;
    }
    this.unavailable.set(true);
  }

  markAvailable(): void {
    this.unavailable.set(false);
  }
}
