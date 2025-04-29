import {Injectable} from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {CommonService} from '../../common/controller/common.service';
import {ApiMessageService} from '../../core/api-message.service';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {ConfigService} from '../../core/config.service';
import {MODULE_CONFIGURAZIONE} from '../../app-routing.module';
import { AttributoEntity } from '../../common/model/attributoentity.model';

@Injectable()
export class AttributoService extends CommonService<AttributoEntity> {

  public static ROUTE = 'attributo';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): AttributoEntity {
    return JsonBaseBuilder.jsonToAttributo(json);
  }

  public getModule(): string {
    return MODULE_CONFIGURAZIONE;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return AttributoService.ROUTE;
  }

  public get(nome: string, nomeEntita: string): Observable<AttributoEntity> {
    return this.getEntity('/' + nome + '/' + nomeEntita, new HttpParams());
  }

}
