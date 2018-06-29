import {CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlSegment} from '@angular/router';
import {Injectable, Injector} from '@angular/core';

import { AuthService } from './auth.service';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {RuoloService} from '../+configurazione/ruolo/ruolo.service';
import {Observable} from 'rxjs/Observable';
import {Ruolo} from '../+configurazione/ruolo/ruolo.model';
import {CommonService} from '../common/controller/common.service';



@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private router: Router,
              protected injector: Injector,
              protected apiMessageService: ApiMessageService) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {

    const service: CommonService<any> = this.injector.get(route.data['service']);
    const pCheck = route.data['function'] ? route.data['function'] : 'pCheck';

    return service[pCheck]().map((result) => {
      if (result) {
        return true;
      }
      this.router.navigate(['/']);
      if (result != null) {
        this.apiMessageService.sendMessage(MessageType.ERROR, 'Permessi non sufficienti');
      } else {
        this.apiMessageService.sendMessage(MessageType.ERROR, 'Il servizio è momentaneamente non disponibile.' +
          ' Riprovare fra alcuni secondi.');
      }
    });
  }

}
