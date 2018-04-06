import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {GeoIndirizzo} from './geo-indirizzo.model';
import {MODULE_GEO} from '../../app-routing.module';

@Injectable()
export class GeoIndirizzoService extends CommonService<GeoIndirizzo> {

  public static ROUTE = 'indirizzo';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): GeoIndirizzo {
    return JsonBaseBuilder.jsonToGeoIndirizzo(json);
  }

  public getModule(): string {
    return MODULE_GEO;
  }

  public getApiService(): string {
    return ConfigService.GEO;
  }

  public getRoute(): string {
    return GeoIndirizzoService.ROUTE;
  }
}
