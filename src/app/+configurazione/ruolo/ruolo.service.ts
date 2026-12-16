
import {of as observableOf, Observable} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';
import {ApiMessageService} from '../../core/api-message.service';
import {Ruolo} from './ruolo.model';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {Table} from '../../common/model/table.model';
import {MODULE_CONFIGURAZIONE} from '../../app-modules';
import {TranslateService} from '@ngx-translate/core';

@Injectable()
export class RuoloService extends CommonService<Ruolo> {

  public static ROUTE = 'ruolo';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService,
                     protected translateService: TranslateService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): Ruolo {
    return JsonBaseBuilder.jsonToRuolo(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return RuoloService.ROUTE;
  }

  public existingDescr(descr: string, entity: Ruolo): Observable<boolean> {
    return this.getBoolean('/existingdescr', new HttpParams()
      .set('descr', descr)
      .set('id', entity?.getId() ? entity?.getId() + '' : ''));
  }

  public existingSigla(sigla: string, entity: Ruolo): Observable<boolean> {
    return this.getBoolean('/existingsigla', new HttpParams()
      .set('sigla', sigla)
      .set('id', entity?.getId() ? entity?.getId() + '' : ''));
  }

  public activeByUsername(username: string): Observable<Ruolo[]> {
    return this.getArray('/ruoliattivi/' + username, new HttpParams());
  }

  public permittedForUrl(urls: string): Observable<Ruolo[]> {
    return observableOf([]);
  }

  public getTable(items: Ruolo[]): Table {
    return Table.buildBaseTable(Ruolo.getTableKeys(), items, this.translateService);
  }

  public byContesto(contestoId: number): Observable<Ruolo[]> {
    return this.getAll({ 'contestoId': contestoId});
  }

  public byTipoEntitaOrganizzativa(tipoEntitaOrganizzativaId: number): Observable<Ruolo[]> {
    return this.getAll({ 'tipoEntitaOrganizzativaId': tipoEntitaOrganizzativaId});
  }

  public getRuoliDelegabili(): Observable<Ruolo[]> {
    return this.getArray('/ruolidelegabili', new HttpParams());
  }

  public isSuperUtente(): Observable<boolean> {
    return this.getBoolean('/isSuperUtente', new HttpParams());
  }

  /**
   * Ruoli assegnati automaticamente dal ruolo gruppo indicato.
   * Il backend lo consente solo ad alcuni profili (es. manager di contesto): per gli altri risponde 403.
   * In quel caso, come per ogni altro errore, si restituisce una lista vuota senza mostrare messaggi:
   * la sezione resta semplicemente vuota.
   */
  public getRuoliAssegnati(sigla: string): Observable<Ruolo[]> {
    const params = new HttpParams().set('siglaRuolo', sigla);
    return this.configService.getApiBase().pipe(
      switchMap(apiBase => this.httpClient.get<any[]>(apiBase + this.getRequestMapping() + '/ruoliassegnati', {params})),
      map(result => (result || []).map(item => this._buildInstance(item))),
      catchError(() => observableOf([] as Ruolo[]))
    );
  }

  /**
   * Cosa permette di fare il ruolo in ACE, calcolato dal backend con le regole di permesso.
   * In caso di errore (es. backend non aggiornato) restituisce null senza messaggi: il riquadro non compare.
   */
  public getCapacita(id: number): Observable<CapacitaRuolo | null> {
    return this.configService.getApiBase().pipe(
      switchMap(apiBase => this.httpClient.get<CapacitaRuolo>(apiBase + this.getRequestMapping() + '/' + id + '/capacita')),
      catchError(() => observableOf(null))
    );
  }
}

export interface CapacitaRuolo {
  sintesi: string[];
  capacita: { area: string; descrizione: string; livello: 'SEMPRE' | 'AMBITO' | 'TUTTI' }[];
}
