import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService, MessageType} from '../../core/api-message.service';
import {Observable} from 'rxjs/Observable';
import {environment} from '../../../environments/environment';
import {ResponseError} from '../../shared/model/rest-error.model';

export abstract class CommonService<T> {

  static BASE = environment.zuul_uri + '/api/ace/v1';

  public constructor(protected httpClient: HttpClient, protected  apiMessageService: ApiMessageService) {}

  abstract getRequestMapping(): string;

  /**
   * Get All.
   * @returns {Observable<T[]>}
   */
  public getAll(): Observable<T[]> {
    return this.httpClient.get<T[]>(CommonService.BASE + this.getRequestMapping()).map(
      (list) => {
        return list;
      }
    ).catch( (error: HttpErrorResponse) => {
      this.apiMessageService.onLoad.next(false);
      return Observable.throw(error.error);
    });
  }


  /**
   * Create.
   * @param entity
   * @returns {Observable<T>}
   */
  public create(entity: any): Observable<T> {

    return this.httpClient.post<T>(CommonService.BASE + this.getRequestMapping() + '/create', entity).map((result: T) => {
      this.apiMessageService.sendMessage(MessageType.SUCCESS, 'Entity creata correttamente.');
      return result;
    }).catch((responseError: HttpErrorResponse) => {
      const restError = ResponseError.build(responseError).getRestError();
      this.apiMessageService.sendMessage(MessageType.ERROR, restError.error);
      return Observable.throw(restError.errors);
    });
  }


}
