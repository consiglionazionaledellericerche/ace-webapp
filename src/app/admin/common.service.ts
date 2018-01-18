import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {Observable} from 'rxjs/Observable';
import {environment} from '../../environments/environment';
import {ResponseError} from '../shared/model/rest-error.model';
import {Base} from './ruolo/base.model';

export abstract class CommonService<T extends Base> {

  static BASE = environment.zuul_uri + '/api/ace/v1';

  public constructor(protected httpClient: HttpClient, protected  apiMessageService: ApiMessageService) {}

  abstract getRequestMapping(): string;

  public createMessage(): string {
    return 'Entity creata correttamente.';
  }

  public deleteMessage(): string {
    return 'Entity eliminata correttamente.';
  }

  public exists(value: any): Observable<boolean> {
    return Observable.of(false);
  }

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
   * Get entity by id.
   * @param {number} id
   * @returns {Observable<T>}
   */
  public getById(id: number): Observable<T> {

    this.apiMessageService.onLoad.next(true);
    return this.httpClient.get<T>(CommonService.BASE + this.getRequestMapping() + '/' + id).map(
      (ruolo) => {
        this.apiMessageService.onLoad.next(false);
        return ruolo;
      },
    )
    .catch( (error: HttpErrorResponse) => {
         this.apiMessageService.onLoad.next(false);
         // se decido di cachare posso restituire la copia cachata
         return Observable.throw(error.error);
    });

  }

  /**
   * Create entity.
   * @param entity
   * @returns {Observable<T>}
   */
  public create(entity: any): Observable<T> {

    return this.httpClient.post<T>(CommonService.BASE + this.getRequestMapping() + '/create', entity).map((result: T) => {
      this.apiMessageService.sendMessage(MessageType.SUCCESS, this.createMessage());
      return result;
    }).catch((responseError: HttpErrorResponse) => {
      const restError = ResponseError.build(responseError).getRestError();
      this.apiMessageService.sendMessage(MessageType.ERROR, restError.error);
      return Observable.throw(restError.errors);
    });
  }

  /**
   * Delete entity.
   * @param {number} id
   * @returns {any}
   */
  public delete(id: number): Observable<T> {

    return this.httpClient.delete<any>(CommonService.BASE + this.getRequestMapping() + '/delete/' + id).map(
      (deletedEntity) => {
        this.apiMessageService.sendMessage(MessageType.SUCCESS, this.deleteMessage());
        this.apiMessageService.onLoad.next(false);
        return deletedEntity;
      }
    ).catch((responseError: HttpErrorResponse) => {
      const restError = ResponseError.build(responseError).getRestError();
      this.apiMessageService.sendMessage(MessageType.ERROR, restError.error);
      return Observable.throw(restError.errors);
    });
  }


}
