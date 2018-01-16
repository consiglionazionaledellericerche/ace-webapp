import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from './common.service';
import {Tool} from './tool.model';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';

@Injectable()
export class ToolService extends CommonService<Tool> {

  public constructor(protected httpClient: HttpClient, protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public getRequestMapping(): string {
    return '/tools';
  }

}
