import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from '@angular/common/http';
import {CommonService} from '../common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Ruolo} from './ruolo.model';
import {Observable} from 'rxjs/Observable';

@Injectable()
export class RuoloService extends CommonService<Ruolo> {

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public getRequestMapping(): string {
    return '/ruoli';
  }

  public exists(descr): Observable<any> {
    const params = new HttpParams().set('descr', descr);
    const url = CommonService.BASE + this.getRequestMapping() + '/exists';
    return this.httpClient.get<Ruolo>(CommonService.BASE + this.getRequestMapping() + '/exists', {params: params});
  }

}
