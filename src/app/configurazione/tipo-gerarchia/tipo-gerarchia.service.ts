import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../admin/common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {TipoGerarchia} from './tipo-gerarchia.model';

@Injectable()
export class TipoGerarchiaService extends CommonService<TipoGerarchia> {

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): TipoGerarchia {
    return new TipoGerarchia(json.id, json.descr);
  }

  public getRequestMapping(): string {
    return '/tipigerarchia';
  }

}
