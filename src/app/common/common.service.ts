import {HttpClient, HttpErrorResponse, HttpParams} from '@angular/common/http';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService, MessageType} from '../core/api-message.service';
import {Observable} from 'rxjs/Observable';
import {environment} from '../../environments/environment';
import {SpringError} from './spring-error.model';
import {Base} from './base.model';
import {Page} from './page.model';
import {Helpers} from './helpers';

export abstract class CommonService<T extends Base> {

  static PAGE_OFFSET = 10;

  static BASE = environment.zuul_uri + '/api/ace/v1';

  public constructor(protected httpClient: HttpClient, protected  apiMessageService: ApiMessageService) {}

  abstract getRequestMapping(): string;

  abstract getRoute(): string;

  private _buildInstance(json: any): T {
    if (json) {
      return this.buildInstance(json);
    }
    return null;
  }

  public abstract buildInstance(json: any): T;

  public saveMessage(): string {
    return 'Entity salvata correttamente.';
  }

  public deleteMessage(): string {
    return 'Entity eliminata correttamente.';
  }

  /**
   * Get All.
   * @returns {Observable<T[]>}
   */
  public getAll(filter?: {}): Observable<T[]> {
    let params = new HttpParams();
    params = this.appendToImmutableHttpParams(filter, params);
    return this.httpClient.get<Page<T>>(CommonService.BASE + this.getRequestMapping(), {params: params}).map(
      (result: Page<T>) => {
        return result.items.map( (item) => this._buildInstance(item));
      }
    ).catch( (httpErrorResponse: HttpErrorResponse) => {
      // this.apiMessageService.onLoad.next(false);
      const springError = new SpringError(httpErrorResponse);
      this.apiMessageService.sendMessage(MessageType.ERROR, springError.httpErrorResponse.message);
      return Observable.throw(springError);
    });
  }

  /**
   * Get Pageable.
   * @param {number} page
   * @returns {Observable<Page<T extends Base>>}
   */
  public getPageable(page: number, filter: {}): Observable<Page<T>> {
    let params = new HttpParams().set('page', page + '').set('offset', CommonService.PAGE_OFFSET + '');
    params = this.appendToImmutableHttpParams(filter, params);
    return this.httpClient.get<Page<T>>(CommonService.BASE + this.getRequestMapping(), {params: params})
      .map(
      (result) => {
        const items: T[] = result.items.map( (item) => this._buildInstance(item));
        return new Page(items, result.count, result.offset, result.page);
      }
    ).catch( (error: HttpErrorResponse) => {
      // this.apiMessageService.onLoad.next(false);
      return Observable.throw(error.error);
    });
  }

  /**
   * Get entity by id.
   * @param {number} id
   * @returns {Observable<T>}
   */
  public getById(id: number): Observable<T> {

    // this.apiMessageService.onLoad.next(true);
    return this.httpClient.get<T>(CommonService.BASE + this.getRequestMapping() + '/' + id).map(
      (item) => {
        // this.apiMessageService.onLoad.next(false);
        return this._buildInstance(item);
      },
    )
    .catch( (error: HttpErrorResponse) => {
         // this.apiMessageService.onLoad.next(false);
         // se decido di cachare posso restituire la copia cachata
         return Observable.throw(error.error);
    });

  }

  /**
   * Save entity.
   * @param entity
   * @returns {Observable<T>}
   */
  public create(entity: any): Observable<T> {

    return this.httpClient.put<T>(CommonService.BASE + this.getRequestMapping() + '/save', entity)
      .map((result) => {

        this.apiMessageService.sendMessage(MessageType.SUCCESS, this.saveMessage());

        return this._buildInstance(result);

      }).catch((httpErrorResponse: HttpErrorResponse) => {

        const springError = new SpringError(httpErrorResponse);

        this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

        return Observable.throw(springError);
      });
  }

  /**
   * Save entity.
   * @param entity
   * @returns {Observable<T>}
   */
  public save(entity: any): Observable<T> {

    if (entity.id === undefined) {
      return this.create(entity);
    }

    return this.httpClient.put<T>(CommonService.BASE + this.getRequestMapping() + '/save', this.toParams(entity))
      .map((result) => {

      this.apiMessageService.sendMessage(MessageType.SUCCESS, this.saveMessage());

      return this._buildInstance(result);

    }).catch((httpErrorResponse: HttpErrorResponse) => {

      const springError = new SpringError(httpErrorResponse);

      this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

      return Observable.throw(springError);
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
        // this.apiMessageService.onLoad.next(false);
        return this._buildInstance(deletedEntity);
      }
    ).catch((httpErrorResponse: HttpErrorResponse) => {

      const springError = new SpringError(httpErrorResponse);

      this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

      return Observable.throw(springError);
    });
  }

  /**
   * Get programmabile. Fornire il path relativo e i queryParams.
   * @param {string} relativePath
   * @param {HttpParams} params
   * @returns {Observable<any>}
   */
  public getEntity(relativePath: string, params: HttpParams): Observable<T> {
    return this.httpClient.get<T>(CommonService.BASE + this.getRequestMapping() + relativePath,
      {params: params}).map( (result) => {
      return this._buildInstance(result);
    }).catch((responseError: HttpErrorResponse) => {
      if (responseError.status === 204) {
        console.log('No content');
        return Observable.of(null);
      }
      console.log('Error:');
      console.log(responseError);
      return Observable.throw(responseError);

    });
  }

  /**
   * Aggiunge i campi presenti in obj in httpParams.
   * N.B. Crea una nuova istanza di HttpParams. Il chiamante deve riassegnare l'istanza.
   * https://stackoverflow.com/questions/45210406/angular-4-3-httpclient-set-params
   * @param {{}} obj
   * @param {HttpParams} httpParams
   * @returns {HttpParams}
   */
  private appendToImmutableHttpParams(obj: {}, httpParams: HttpParams) {
    if (obj === undefined) {
      return httpParams;
    }
    Object.keys(obj).forEach((key) => {
      let value = obj[key];
      if (value === null) {
        return;
      }
      if (value instanceof Base) {
        value = value.getId();
        obj[key] = value;
      }
      if (value instanceof Date) {
        value = Helpers.formatDate(value);
      }
      httpParams = httpParams.append(key, value);
    });
    return httpParams;
  }

  private toParams(params): {} {
    const obj = {};
    Object.keys(params).forEach((key) => {
      let value = params[key];
      if (value instanceof Base) {
        value = value.getId();
        obj[key + 'Id'] = value;
        return;
      }
      if (value instanceof Date) {
        value = Helpers.formatDate(value);
      }
      obj[key] = value;
    });
    return obj;
  }


}
