import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {TipoEntitaOrganizzativa} from '../../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';

@Injectable()
export class EntitaOrganizzativaService extends CommonService<EntitaOrganizzativa> {

  public static ROUTE = 'entitaorganizzativa';

  public static buildFromJson(json): EntitaOrganizzativa {
    if (json === null) {
      return null;
    }
    return new EntitaOrganizzativa(json.id,
      json.denominazione,
      json.denominazionebreve,
      json.sigla,
      json.idnsip,
      json.cdsuo,
      json.iniziovalidita,
      json.finevalidita,
      json.carattere,
      new TipoEntitaOrganizzativa(json.tipo.id,
        json.tipo.descr, json.tipo.iniziovalidita, json.tipo.finevalidita));
  }

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): EntitaOrganizzativa {
    return EntitaOrganizzativaService.buildFromJson(json);
  }

  public getRequestMapping(): string {
    return '/' + EntitaOrganizzativaService.ROUTE;
  }

  public getRoute(): string {
    return EntitaOrganizzativaService.ROUTE;
  }
}
