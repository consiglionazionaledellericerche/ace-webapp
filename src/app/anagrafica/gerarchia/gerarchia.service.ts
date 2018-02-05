import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Gerarchia} from './gerarchia.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {TipoGerarchiaService} from '../../configurazione/tipogerarchia/tipogerarchia.service';
import {Legend} from '../../common/legend.model';
import {TipoGerarchia} from '../../configurazione/tipogerarchia/tipogerarchia.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {TipoEntitaOrganizzativa} from '../../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';

@Injectable()
export class GerarchiaService extends CommonService<Gerarchia> {

  public static ROUTE = 'gerarchia';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): Gerarchia {
    return new Gerarchia(json.id,
      json.figlioguida,
      EntitaOrganizzativaService.buildFromJson(json.padre),
      EntitaOrganizzativaService.buildFromJson(json.figlio),
      TipoGerarchiaService.buildFromJson(json.tipo),
      json.iniziovalidita,
      json.finevalidita);
  }

  public getRequestMapping(): string {
    return '/' + GerarchiaService.ROUTE;
  }

  public getRoute(): string {
    return GerarchiaService.ROUTE;
  }

  public buildLegend(list: Gerarchia[]): Legend[] {

    const map: Map<number, Legend> = new Map();

    list.forEach( (item) => {

      if (item.padre && !map.get(item.padre.tipo.getId())) {
        const legend = new Legend('cube', this.getColor(item.padre.tipo), item.padre.tipo.getLabel());
        map.set(item.padre.tipo.getId(), legend);
      }

      if (item.figlio && !map.get(item.figlio.tipo.getId())) {
        const legend = new Legend('cube', this.getColor(item.figlio.tipo), item.figlio.tipo.getLabel());
        map.set(item.figlio.tipo.getId(), legend);
      }

    });

    return Array.from(map.values());
  }

  private getColor(tipo: TipoEntitaOrganizzativa) {
    if (tipo.id === 21) {
      return 'info';
    }
    if (tipo.id === 23) {
      return 'secondary';
    }
    if (tipo.id === 24) {
      return 'success';
    }
    return 'dark';
  }
}
