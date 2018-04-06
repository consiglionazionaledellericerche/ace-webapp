import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {GeoComune} from './geo-comune.model';
import {Observable} from 'rxjs/Observable';
import {MODULE_GEO} from '../../app-routing.module';

@Injectable()
export class GeoComuneService extends CommonService<GeoComune> {

  public static ROUTE = 'comune';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): GeoComune {
    return JsonBaseBuilder.jsonToGeoComune(json);
  }

  public getModule(): string {
    return MODULE_GEO;
  }

  public getApiService(): string {
    return ConfigService.GEO;
  }

  public getRoute(): string {
    return GeoComuneService.ROUTE;
  }

  public byCodiceIstat(codiceIstat: string): Observable<GeoComune> {
    return this.getEntity('/byCodiceIstat/' + codiceIstat, new HttpParams());
  }
}
