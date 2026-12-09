import {Injectable} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';

import {ApiMessageService} from '../../core/api-message.service';
import {Observable, of} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {Table} from '../../common/model/table.model';
import {MODULE_CONFIGURAZIONE} from '../../app-modules';
import {Utente} from './utente.model';

@Injectable()
export class UtenteService extends CommonService<Utente> {

  public static ROUTE = 'utente';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): Utente {
    return JsonBaseBuilder.jsonToUtente(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return UtenteService.ROUTE;
  }

  public existingUsername(username: string, entity: Utente): Observable<boolean> {
    return this.getBoolean('/existingusername', new HttpParams()
      .set('username', username)
      .set('id', entity?.getId() ? entity?.getId() + '' : ''));
  }

  public existingEmail(email: string, entity: Utente): Observable<boolean> {
    return this.getBoolean('/existingemail', new HttpParams()
      .set('email', email)
      .set('id', entity?.getId() ? entity?.getId() + '' : ''));
  }

  public getTable(items: Utente[]): Table {
    return Table.buildBaseTable(Utente.getTableKeys(), items);
  }

  /**
   * true se l'utenza esiste in ACE ed è leggibile dall'utente corrente, false altrimenti (403/404/errore),
   * senza mostrare notifiche: usato dall'header per sapere se l'utente è un utente ACE.
   */
  public isUtenteAce(username: string): Observable<boolean> {
    return this.configService.getApiBase().pipe(
      switchMap(apiBase => this.httpClient.get(apiBase + this.getRequestMapping() + '/' + encodeURIComponent(username))),
      map(result => !!result),
      catchError(() => of(false)));
  }

  public byUsername(username: string): Observable<Utente> {
    return this.getEntity('/' + username, new HttpParams());
  }

}
