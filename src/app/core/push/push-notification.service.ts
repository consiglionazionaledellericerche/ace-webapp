import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SwPush } from '@angular/service-worker';
import { Observable, catchError, firstValueFrom, map, of, switchMap } from 'rxjs';
import { ConfigService } from '../config.service';
import { MenuService } from '../header/menu.service';
import { NavbarMenu } from '../header/model/navbar-menu.model';
import { Menu } from '../header/model/menu.model';
import { MenuItem } from '../header/model/menuitem.model';

/** Argomento delle notifiche: nuovi ruoli provvisori da gestire. */
export const TOPIC_RUOLO_PROVVISORIO = 'ruolo-provvisorio';

/** Pagina che concede il permesso "Gestione Assegnazione Ruolo Provvisorio" (stessa voce del menu). */
export const PATH_GESTIONE_PROVVISORI = '/anagrafica/ruolopersona/provv';

export type PushState =
  | 'unsupported'   // browser senza service worker / notifiche, oppure build di sviluppo
  | 'denied'        // l'utente ha bloccato le notifiche per ACE nel browser
  | 'off'           // possibile, ma non abilitate
  | 'on';           // abilitate su questo dispositivo

/**
 * Notifiche push (Web Push) dei nuovi ruoli provvisori.
 *
 * L'utente le abilita esplicitamente, per dispositivo, dal pannello utente; l'opzione compare solo a chi ha il
 * permesso "Gestione Assegnazione Ruolo Provvisorio". L'iscrizione del browser viene registrata nel backend,
 * che invia la notifica quando viene creato un ruolo provvisorio (vedi docs/notifiche-push.md).
 * Le notifiche arrivano anche ad applicazione chiusa, purché il browser sia attivo.
 */
@Injectable({ providedIn: 'root' })
export class PushNotificationService {

  private readonly swPush = inject(SwPush);
  private readonly http = inject(HttpClient);
  private readonly configService = inject(ConfigService);
  private readonly menuService = inject(MenuService);
  private readonly router = inject(Router);

  readonly state = signal<PushState>('unsupported');
  /** L'utente ha il permesso di gestire i ruoli provvisori. */
  readonly allowed = signal(false);
  readonly busy = signal(false);

  constructor() {
    if (this.supported()) {
      this.state.set(Notification.permission === 'denied' ? 'denied' : 'off');
      // stato reale dell'iscrizione di questo browser
      this.swPush.subscription.subscribe(subscription => {
        if (Notification.permission === 'denied') {
          this.state.set('denied');
        } else {
          this.state.set(subscription ? 'on' : 'off');
        }
      });
      // clic su una notifica mentre l'app è aperta (ad app chiusa la apre il service worker, vedi la guida)
      this.swPush.notificationClicks.subscribe(({ notification }) => {
        const url = notification?.data?.url || PATH_GESTIONE_PROVVISORI;
        this.router.navigateByUrl(url);
      });
    }
    this.menuService.navbarEvaluated.subscribe((navbar: NavbarMenu) => this.allowed.set(PushNotificationService.hasPath(navbar)));
    if (this.menuService.navbarMenu) {
      this.allowed.set(PushNotificationService.hasPath(this.menuService.navbarMenu));
    }
  }

  supported(): boolean {
    return this.swPush.isEnabled && typeof window !== 'undefined' && 'Notification' in window && 'PushManager' in window;
  }

  /** Chiede il permesso al browser, iscrive questo dispositivo e lo registra nel backend. */
  async enable(): Promise<void> {
    if (!this.supported() || this.busy()) {
      return;
    }
    this.busy.set(true);
    try {
      const serverPublicKey = await firstValueFrom(this.api(base => this.http.get(base + '/v1/push/vapid-public-key', { responseType: 'text' })));
      const subscription = await this.swPush.requestSubscription({ serverPublicKey: serverPublicKey.trim() });
      const json = subscription.toJSON();
      await firstValueFrom(this.api(base => this.http.post(base + '/v1/push/subscriptions', {
        endpoint: json.endpoint,
        p256dh: json.keys?.['p256dh'],
        auth: json.keys?.['auth'],
        topics: [TOPIC_RUOLO_PROVVISORIO],
        userAgent: navigator.userAgent
      })));
      this.state.set('on');
    } catch (error) {
      // permesso negato dall'utente nella richiesta del browser, oppure backend non disponibile
      this.state.set(Notification.permission === 'denied' ? 'denied' : 'off');
      try { await this.swPush.unsubscribe(); } catch { /* nessuna iscrizione attiva */ }
      throw error;
    } finally {
      this.busy.set(false);
    }
  }

  /** Cancella l'iscrizione di questo dispositivo (nel backend e nel browser). */
  async disable(): Promise<void> {
    if (!this.supported() || this.busy()) {
      return;
    }
    this.busy.set(true);
    try {
      const subscription = await firstValueFrom(this.swPush.subscription);
      if (subscription) {
        const params = new HttpParams().set('endpoint', subscription.endpoint);
        await firstValueFrom(this.api(base => this.http.delete(base + '/v1/push/subscriptions', { params }))
          .pipe(catchError(() => of(null))));
        await this.swPush.unsubscribe();
      }
      this.state.set('off');
    } finally {
      this.busy.set(false);
    }
  }

  private api<T>(call: (base: string) => Observable<T>): Observable<T> {
    return this.configService.getApiBase().pipe(map(base => base + ConfigService.ACE), switchMap(call));
  }

  private static hasPath(navbar: NavbarMenu): boolean {
    if (!navbar) {
      return false;
    }
    const find = (nodes: any[]): boolean => nodes.some(node =>
      node instanceof Menu ? find(node.getChildren()) : node instanceof MenuItem && node.path === PATH_GESTIONE_PROVVISORI && node.isActive());
    return find(navbar.menus);
  }
}
