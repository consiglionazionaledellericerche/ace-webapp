import {CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlSegment} from '@angular/router';
import { Injectable } from '@angular/core';

import { AuthService } from './auth.service';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {RuoloService} from '../+configurazione/ruolo/ruolo.service';
import {Observable} from 'rxjs/Observable';
import {Ruolo} from '../+configurazione/ruolo/ruolo.model';



@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService,
              private ruoloService: RuoloService,
              private router: Router,
              protected apiMessageService: ApiMessageService) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {

    if (!this.authService.isAuthenticated()) {
      return Observable.of(false);
    }

    return this.ruoloService.permittedForUrl(this.buildUrl(route)).switchMap( ruoliUrl => {
      return this.ruoloService.activeByUsername(this.authService.getUsername()).map( ruoliUtente => {
        if (this.matchRuolo(ruoliUrl, ruoliUtente)) {
          return true;
        }
        this.router.navigate(['/']);
        this.apiMessageService.sendMessage(MessageType.WARNING, 'Dove credi di andare?');
        return false;
      });
    });
  }

  public matchRuolo(ruoliUrl: Ruolo[], ruoliUtente: Ruolo[]) {
    let match = false;
    ruoliUrl.forEach(ruoloUrl => {
      ruoliUtente.forEach(ruoloUtente => {
        if (ruoloUrl.getId() === ruoloUtente.getId()) {
          match = true;
        }
      });
    });
    return match;
  }


  /**
   * Costruisce il path compatibile con le drools spring. TODO: Migliorarlo.
   * @param {ActivatedRouteSnapshot} route
   * @returns {string}
   */
  private buildUrl(route: ActivatedRouteSnapshot): string {
    let routeConfig = '';
    route.pathFromRoot.forEach(routeSnap => {
      if (routeSnap.routeConfig && routeSnap.routeConfig.path) {
        routeConfig = routeConfig + routeSnap.routeConfig.path + '/';
      }
    });
    const segments = routeConfig.slice(0, -1).split('/');
    const cleanedSegments = [];
    segments.forEach( (segment, i) => {
      if (segment.startsWith(':')) {
        cleanedSegments[i] = '{' + segment.substring(1) + '}';
      } else {
        cleanedSegments[i] = segment;
      }
    });
    let cleanedUrl = '';
    cleanedSegments.forEach(segment => {
      cleanedUrl = cleanedUrl + segment + '/';
    });
    return cleanedUrl.slice(0, -1);
  }

}
