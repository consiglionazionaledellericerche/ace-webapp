import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {TipoGerarchia} from './tipogerarchia.model';
import {Observable} from 'rxjs/Observable';

@Injectable()
export class TipoGerarchiaService extends CommonService<TipoGerarchia> {

  public static ROUTE = 'tipogerarchia';

  public static buildFromJson(json): TipoGerarchia {
    return new TipoGerarchia(json.id, json.descr);
  }
  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): TipoGerarchia {
    return TipoGerarchiaService.buildFromJson(json);
  }

  public getRequestMapping(): string {
    return '/' + TipoGerarchiaService.ROUTE;
  }

  public getRoute(): string {
    return TipoGerarchiaService.ROUTE;
  }

  public existing(descr: string, id: number): Observable<TipoGerarchia> {
    return this.getEntity('/existing', new HttpParams()
      .set('descr', descr)
      .set('id', id ? id + '' : ''));
  }

}
