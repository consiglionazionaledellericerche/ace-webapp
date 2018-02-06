import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/json-base-builder';


@Injectable()
export class EntitaOrganizzativaService extends CommonService<EntitaOrganizzativa> {

  public static ROUTE = 'entitaorganizzativa';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router) {
    super(httpClient, apiMessageService, router);
  }

  public buildInstance(json: any): EntitaOrganizzativa {
    return JsonBaseBuilder.jsonToEntitaOrganizzativa(json);
  }

  public getRequestMapping(): string {
    return '/' + EntitaOrganizzativaService.ROUTE;
  }

  public getRoute(): string {
    return EntitaOrganizzativaService.ROUTE;
  }
}
