import {Observable, of} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {HttpErrorResponse} from '@angular/common/http';
import {SpringError} from '../../common/model/spring-error.model';
import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService, MessageType} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Cruscotto} from './cruscotto.model';
import {ConfigService} from '../../core/config.service';
import {MODULE_CONFIGURAZIONE} from '../../app-modules';
import {HttpParams} from '@angular/common/http';
import { PrincipalService } from '../../common/controller/principal.service';

@Injectable()
export class CruscottoService extends PrincipalService<Cruscotto> {

  public static ROUTE = 'cruscotto';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): Cruscotto {
    return JsonBaseBuilder.jsonToCruscotto(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return CruscottoService.ROUTE;
  }

  public getAllRuoliAttivi(utenteId: number): Observable<Cruscotto[]> {
    return this.getArray( '/ruoliAttivi', new HttpParams().set('idUtente', utenteId + ''));
  }

  /**
   * Ruoli attivi per il cruscotto. Se l'utente corrente non può vedere i ruoli dell'utenza scelta (403)
   * restituisce {nonAbilitato: true} senza mostrare notifiche: il cruscotto lo spiega nella pagina.
   */
  public getRuoliAttiviCruscotto(utenteId: number): Observable<{ ruoli: Cruscotto[], nonAbilitato: boolean }> {
    return this.configService.getApiBase().pipe(
      switchMap(apiBase => this.httpClient.get<any[]>(apiBase + this.getRequestMapping() + '/ruoliAttivi',
        {params: new HttpParams().set('idUtente', utenteId + '')})),
      map(result => ({ ruoli: (result || []).map(item => this._buildInstance(item)), nonAbilitato: false })),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 403) {
          return of({ ruoli: [] as Cruscotto[], nonAbilitato: true });
        }
        this.apiMessageService.sendMessage(MessageType.ERROR, new SpringError(error).getRestErrorMessage());
        return of({ ruoli: [] as Cruscotto[], nonAbilitato: false });
      }));
  }
}
