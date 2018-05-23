import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Observable} from 'rxjs/Observable';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {Table} from '../../common/model/table.model';
import {MODULE_CONFIGURAZIONE} from '../../app-routing.module';
import {TipoGerarchiaStruttura} from './tipogerarchiastruttura.model';
import {TipoGerarchia} from '../tipogerarchia/tipogerarchia.model';
import {EntitaOrganizzativa} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.model';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../../+anagrafica/gerarchia/gerarchia.model';

@Injectable()
export class TipoGerarchiaStrutturaService extends CommonService<TipoGerarchiaStruttura> {

  public static ROUTE = 'tipogerarchiastruttura';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): TipoGerarchiaStruttura {
    return JsonBaseBuilder.jsonToTipoGerarchiaStruttura(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return TipoGerarchiaStrutturaService.ROUTE;
  }

  public getTable(items: TipoGerarchiaStruttura[]): Table {
    return Table.buildBaseTable(TipoGerarchiaStruttura.getTableKeys(), items);
  }

  public byTipoEntitaOrganizzativa(tipoEntitaOrganizzativaId: number): Observable<TipoGerarchiaStruttura[]> {
    return this.getAll({ 'tipoEntitaOrganizzativaId': tipoEntitaOrganizzativaId});
  }

  public tipiEntitaOrganizzativa(tipoGerarchia: TipoGerarchia,
                                 gerarchia: Gerarchia,
                                 inizio, fine): Observable<TipoEntitaOrganizzativa[]> {

    const tipoGerarchiaId = tipoGerarchia ? tipoGerarchia.getId() : gerarchia.tipo.getId();
    const padreId = gerarchia && gerarchia.figlio ? gerarchia.figlio.tipo.getId() : null;

    return this.getAll(
      { 'tipoEntitaOrganizzativaId': padreId, 'tipoGerarchia': tipoGerarchiaId}).map( (items) => {
      const result: TipoEntitaOrganizzativa[] = [];
      items.forEach( tipoGerarchiaStruttura => {
        const bothNull = !padreId && !tipoGerarchiaStruttura.padre;
        const sameId = tipoGerarchiaStruttura.padre && tipoGerarchiaStruttura.padre.getId() === padreId;
        const periodOk = tipoGerarchiaStruttura.figlio.periodBelongToPeriod(inizio, fine);
        if ((bothNull || sameId) && periodOk) {
          result.push(tipoGerarchiaStruttura.figlio);
        }
      });
      return result;
    });
  }
}
