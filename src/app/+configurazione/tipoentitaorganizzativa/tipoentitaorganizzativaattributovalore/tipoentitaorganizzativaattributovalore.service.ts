import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../../core/api-message.service';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../../common/builder/json-base-builder';
import {ConfigService} from '../../../core/config.service';
import {MODULE_CONFIGURAZIONE} from '../../../app-routing.module';
import {TipoEntitaOrganizzativaAttributoValore} from './tipoentitaorganizzativaattributovalore.model';
import {
  CommonAttributoValoreService
} from '../../../common/controller/common-attributo-valore.service';

@Injectable()
export class TipoEntitaOrganizzativaAttributoValoreService extends
  CommonAttributoValoreService<TipoEntitaOrganizzativaAttributoValore> {

  public static ROUTE = 'tipoentitaorganizzativaattributovalore';

  public constructor(public httpClient: HttpClient,
                     public apiMessageService: ApiMessageService,
                     public router: Router,
                     public configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): TipoEntitaOrganizzativaAttributoValore {
    return JsonBaseBuilder.jsonToTipoEntitaOrganizzativaAttributoValore(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return TipoEntitaOrganizzativaAttributoValoreService.ROUTE;
  }

}
