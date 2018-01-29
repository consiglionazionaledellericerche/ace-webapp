import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../admin/common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Ruolo} from './ruolo.model';
import {Observable} from 'rxjs/Observable';

@Injectable()
export class RuoloService extends CommonService<Ruolo> {

  public static ROUTE = 'ruolo';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): Ruolo {
    return new Ruolo(json.id, json.descr);
  }

  public getRequestMapping(): string {
    return '/' + RuoloService.ROUTE;
  }

  public getRoute(): string {
    return RuoloService.ROUTE;
  }

  public existing(descr: string, id: number): Observable<Ruolo> {
    return this.getEntity('/existing', new HttpParams()
      .set('descr', descr)
      .set('id', id ? id + '' : ''));
  }

}
