import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

import {AttributoValore} from '../model/attributovalore.model';
import {CommonService} from './common.service';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {ApiMessageService, MessageType} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {ConfigService} from '../../core/config.service';
import {Observable} from 'rxjs/Observable';
import {Helpers} from '../helpers/helpers';
import {SpringError} from '../model/spring-error.model';
import {Page} from '../model/page.model';

export abstract class CommonAttributoValoreService<T extends AttributoValore> extends CommonService<T> {

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public byTarget(entityId: number): Observable<T[]> {
    return this.getAll({}, '/bytarget/' + entityId);
  }

  /**
   * Set multipla.
   * @param entity
   * @returns {Observable<T>}
   */
  public set(entities: any[]): Observable<T[]> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.post<Page<T>>(apiBase + this.getRequestMapping() + '/set', entities)
        .map((result) => {
          if (!result.items) {
            return [];
          }
          const items: T[] = result.items.map((item) => {
            const instance: T = this._buildInstance(item);
            return instance;
          });
          return items;

        }).catch((httpErrorResponse: HttpErrorResponse) => {

          const springError = new SpringError(httpErrorResponse);

          this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

          return Observable.throw(springError);
        });

    });
  }

}
