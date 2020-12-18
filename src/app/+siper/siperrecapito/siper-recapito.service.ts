import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';

import {ApiMessageService} from '../../core/api-message.service';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {MODULE_SIPER} from '../../app-routing.module';
import {SiperRecapito} from './siper-recapito.model';

@Injectable()
export class SiperRecapitoService extends CommonService<SiperRecapito> {

  public static ROUTE = 'dipendente';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): SiperRecapito {
    return JsonBaseBuilder.jsonToSiperRecapito(json);
  }

  public getModule(): string {
    return MODULE_SIPER;
  }

  public getApiService(): string {
    return ConfigService.SIPER;
  }

  public getRoute(): string {
    return SiperRecapitoService.ROUTE;
  }

  public byMatricola(matricola: string): Observable<SiperRecapito> {
    return this.getEntity('/recapito/' + matricola, new HttpParams());
  }
}