import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {Observable} from 'rxjs/Observable';

@Injectable()
export class TipoEntitaOrganizzativaService extends CommonService<TipoEntitaOrganizzativa> {

  public static ROUTE = 'tipoentitaorganizzativa';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): TipoEntitaOrganizzativa {
    return new TipoEntitaOrganizzativa(json.id, json.descr, json.iniziovalidita, json.finevalidita);
  }

  public getRequestMapping(): string {
    return '/' + TipoEntitaOrganizzativaService.ROUTE;
  }

  public getRoute(): string {
    return TipoEntitaOrganizzativaService.ROUTE;
  }

  public existing(descr: string, id: number): Observable<TipoEntitaOrganizzativa> {
    return this.getEntity('/existing', new HttpParams()
      .set('descr', descr)
      .set('id', id ? id + '' : ''));
  }


}
