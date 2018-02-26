import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../common/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/json-base-builder';
import {AssegnazioneRuoloPersona} from './assegnazioneruolopersona.model';
import {ConfigService} from '../../core/config.service';

@Injectable()
export class AssegnazioneRuoloPersonaService extends CommonService<AssegnazioneRuoloPersona> {

  public static ROUTE = 'assegnazioneruolopersona';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): AssegnazioneRuoloPersona {
    return JsonBaseBuilder.jsonToAssegnazioneRuoloPersona(json);
  }

  public getRequestMapping(): string {
    return '/' + AssegnazioneRuoloPersonaService.ROUTE;
  }

  public getRoute(): string {
    return AssegnazioneRuoloPersonaService.ROUTE;
  }

}
