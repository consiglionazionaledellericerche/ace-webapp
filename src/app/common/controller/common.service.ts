import {HttpClient, HttpErrorResponse, HttpHeaders, HttpParams} from '@angular/common/http';
import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService, MessageType} from '../../core/api-message.service';
import {Observable} from 'rxjs/Observable';
import {SpringError} from '../model/spring-error.model';
import {Base} from '../model/base.model';
import {Page} from '../model/page.model';
import {Helpers} from '../helpers/helpers';
import {Router} from '@angular/router';
import {Enum} from '../model/enum.model';
import {ConfigService} from '../../core/config.service';

export abstract class CommonService<T extends Base> {

  // this.apiMessageService.onLoad.next(false);
  // this.apiMessageService.onLoad.next(true);

  static PAGE_OFFSET = 10;

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {}

  private _buildInstance(json: any): T {
    if (json) {
      const instance: T = this.buildInstance(json);
      if (!instance.hasId()) {
        throw new TypeError('Errore interno all\'applicazione codice 1');
      }
      return instance;
    }
    return null;
  }

  public getRequestMapping(): string {
    return this.getApiService() + '/v' + this.getApiVersion() + '/' + this.getRoute();
  }

  public getSelect2Mapping(): string {
    return this.getRequestMapping() + '/select2';
  }

  public abstract buildInstance(json: any): T;

  public abstract getModule(): string;

  public abstract getRoute(): string;

  public abstract getApiService(): string;

  public getApiVersion() {
    return 1;
  }

  public saveMessage(): string {
    return 'Elemento salvato correttamente.';
  }

  public deleteMessage(): string {
    return 'Elemento cancellato correttamente.';
  }

  /**
   * Get All.
   * @returns {Observable<T[]>}
   */
  public getAll(filter?: {}): Observable<T[]> {

    let params = new HttpParams();

    params = this.appendToImmutableHttpParams(filter, params);

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<Page<T>>( apiBase + this.getRequestMapping(), {params: params}).map(
        (result) => {

          try {
            const items: T[] = result.items.map((item) => {
              const instance: T = this._buildInstance(item);
              return instance;
            });

            return items;

          } catch (ex) {

            console.log(ex);

            this.apiMessageService.sendMessage(MessageType.ERROR, ex.message);

            Observable.throw(ex);
          }

        }).catch( (httpErrorResponse: HttpErrorResponse) => {

        const springError = new SpringError(httpErrorResponse);

        this.apiMessageService.sendMessage(MessageType.ERROR,  springError.getRestErrorMessage());

        return Observable.throw(springError);

      });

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

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<Page<T>>(apiBase + this.getRequestMapping(), {params: params})
        .map((result) => {

          try {
            const items: T[] = result.items.map((item) => {
              const instance: T = this._buildInstance(item);
              return instance;
            });

            return new Page(items, result.count, result.offset, result.page);

          } catch (ex) {

            console.log(ex);

            this.apiMessageService.sendMessage(MessageType.ERROR, ex.message);

            Observable.throw(ex);
          }

        }).catch( (error: HttpErrorResponse) => {

          const springError = new SpringError(error);

          this.apiMessageService.sendMessage(MessageType.ERROR,  springError.getRestErrorMessage());

          return Observable.throw(error.error);

        });

    });
  }

  /**
   * Get entity by id.
   * @param {number} id
   * @returns {Observable<T>}
   */
  public getById(id: number): Observable<T> {

    if (!id) {
      this.apiMessageService.sendMessage(MessageType.ERROR, 'Id richiesta mancante');
      Observable.throw(null);
    }

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<T>(apiBase + this.getRequestMapping() + '/' + id).map(

        (item) => {

          try {
            const instance: T = this._buildInstance(item);
            return instance;

          } catch (ex) {

            console.log(ex);

            this.apiMessageService.sendMessage(MessageType.ERROR, ex);

            Observable.throw(ex);
          }

        }).catch( (httpErrorResponse: HttpErrorResponse) => {

        const springError = new SpringError(httpErrorResponse);

        this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

        return Observable.throw(springError);

      });

    });

  }

  /**
   * Save entity.
   * @param entity
   * @returns {Observable<T>}
   */
  public create(entity: T): Observable<T> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.put<T>(apiBase + this.getRequestMapping() + '/save', this.entityToJson(entity))
        .map((result) => {

          this.apiMessageService.sendMessage(MessageType.SUCCESS, this.saveMessage());

          return this._buildInstance(result);

        }).catch((httpErrorResponse: HttpErrorResponse) => {

          // TODO: con daniele uniformare l'errore nella delete con il formato di validazione
          // const springError = new SpringError(httpErrorResponse);
          this.apiMessageService.sendMessage(MessageType.ERROR, httpErrorResponse.error.message);
          // this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());
          return Observable.throw(httpErrorResponse);
          // return Observable.throw(springError);
        });

    });
  }

  /**
   * Save entity.
   * @param entity
   * @returns {Observable<T>}
   */
  public save(entity: T): Observable<T> {

    if (!entity.getId()) {
      return this.create(entity);
    }

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.put<T>(apiBase + this.getRequestMapping() + '/save', this.entityToJson(entity))
        .map((result) => {

          this.apiMessageService.sendMessage(MessageType.SUCCESS, this.saveMessage());

          return this._buildInstance(result);

        }).catch((httpErrorResponse: HttpErrorResponse) => {

          // TODO: con daniele uniformare l'errore nella delete con il formato di validazione
          // const springError = new SpringError(httpErrorResponse);
          this.apiMessageService.sendMessage(MessageType.ERROR, httpErrorResponse.error.message);
          // this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());
          return Observable.throw(httpErrorResponse);
          // return Observable.throw(springError);
        });
    });
  }

  /**
   * Delete entity.
   * @param {number} id
   * @returns {any}
   */
  public delete(id: number) {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.delete<any>(apiBase + this.getRequestMapping() + '/delete/' + id).map(
        (deletedEntity) => {

          this.apiMessageService.sendMessage(MessageType.SUCCESS, this.deleteMessage());

          // return this._buildInstance(deletedEntity);

        }).catch((httpErrorResponse: HttpErrorResponse) => {

        // TODO: con daniele uniformare l'errore nella delete con il formato di validazione
        // const springError = new SpringError(httpErrorResponse);
        this.apiMessageService.sendMessage(MessageType.ERROR, httpErrorResponse.error.message);
        // this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());
        return Observable.throw(httpErrorResponse);
        // return Observable.throw(springError);
      });

    });
  }

  /**
   * Get programmabile. Fornire il path relativo e i queryParams.
   * @param {string} relativePath
   * @param {HttpParams} params
   * @returns {Observable<any>}
   */
  public getEntity(relativePath: string, params: HttpParams): Observable<T> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<T>(apiBase + this.getRequestMapping() + relativePath,
        {params: params}).map( (result) => {

        const instance: T = this._buildInstance(result);

        return instance;

      }).catch((responseError: HttpErrorResponse) => {

        if (responseError.status === 204) {  // No Content
          return Observable.of(null);
        }

        const springError = new SpringError(responseError);

        this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

        return Observable.throw(responseError);

      });

    });
  }

  /**
   * Get programmabile. Fornire il path relativo e i queryParams.
   * @param {string} relativePath
   * @param {HttpParams} params
   * @returns {Observable<any>}
   */
  public getArray(relativePath: string, params: HttpParams): Observable<T[]> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<T[]>(apiBase + this.getRequestMapping() + relativePath,
        {params: params}).map( (result: T[]) => {

        const items: T[] = result.map((item) => {
          const instance: T = this._buildInstance(item);
          return instance;
        });

        return items;

      }).catch((responseError: HttpErrorResponse) => {

        if (responseError.status === 204) {  // No Content
          return Observable.of(null);
        }

        const springError = new SpringError(responseError);

        this.apiMessageService.sendMessage(MessageType.ERROR, springError.getRestErrorMessage());

        return Observable.throw(responseError);

      });

    });
  }

  /**
   * Get programmabile. Fornire il path relativo e i queryParams.
   * @param {string} relativePath
   * @param {HttpParams} params
   * @returns {Observable<any>}
   */
  public getBoolean(relativePath: string, params: HttpParams): Observable<boolean> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<T>(apiBase + this.getRequestMapping() + relativePath,
        {params: params}).map( (result) => {
        return result;
      }).catch((responseError: HttpErrorResponse) => {
        return Observable.throw(responseError);
      });

    });
  }

  /**
   * Aggiunge i campi presenti in obj in httpParams.
   *
   * N.B. Crea una nuova istanza di HttpParams. Il chiamante deve riassegnare l'istanza.
   * https://stackoverflow.com/questions/45210406/angular-4-3-httpclient-set-params
   *
   * Per le entity Base assegna come valore getId().
   * Per le entity Enum assegna come valore getEnumValue().
   *
   * @param {{}} obj
   * @param {HttpParams} httpParams
   * @returns {HttpParams}
   */
  private appendToImmutableHttpParams(obj: {}, httpParams: HttpParams) {
    if (obj === undefined) {
      return httpParams;
    }
    Object.keys(obj).forEach((key) => {
      const value = obj[key];
      if (value === null || value === undefined) {
        return;
      }
      if (value instanceof Base) {
        httpParams = httpParams.append(key, value.getId() + '');
        return;
      }
      if (value instanceof Enum) {
        httpParams = httpParams.append(key, value.getEnumValue());
        return;
      }
      if (value instanceof Date) {
        httpParams = httpParams.append(key, Helpers.formatDate(value));
        return;
      }
      httpParams = httpParams.append(key, value);
    });
    return httpParams;
  }

  /**
   * Converte in json l'entity di tipo T, compatibile con il suo DTO.
   *
   * La chiave che relaziona una Base viene costruita appendendo 'Id'.
   *
   * @param params
   * @returns {{}}
   */
  private entityToJson(entity: T): {} {
    const obj = {};
    Object.keys(entity).forEach((key) => {
      const value = entity[key];
      if (value instanceof Base) {
        key = key;
      }
      if (value instanceof Array) {
        obj[key] = [];
        value.forEach( item => {
          obj[key].push(this.valueToJson(item));
        });
        return;
      } else {
        obj[key] = this.valueToJson(value);
      }
    });
    return obj;
  }

  private valueToJson(value) {
    if (value === null || value === undefined) {
      return;
    }
    if (value instanceof Base) {
      return value.referenceValue();
    }
    if (value instanceof Enum) {
      return value.getEnumValue();
    }
    if (value instanceof Date) {
      return Helpers.formatDate(value);
    }
    return value;
  }

  /**
   * Check Get All.
   * @returns {Observable<boolean>}
   */
  public checkGetAll(): Observable<boolean> {
    const requestOptions = {
      headers: new HttpHeaders({
        'permission-check': 'true'
      }),
    };

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<void>(apiBase + this.getRequestMapping(), requestOptions).map(
        () => {
          return true;
        }).catch( (result) => {
        return Observable.of(result.status === 200);
      });

    });

  }

  /**
   * Check Get By Id.
   * @returns {Observable<boolean>}
   */
  public checkGetById(id: number): Observable<boolean> {

    return this.configService.getApiBase().switchMap((apiBase) => {

      return this.httpClient.get<Page<T>>(apiBase + this.getRequestMapping() + '/' + id).map(
        () => {
          return true;
        }).catch( () => {
        return Observable.of(false);
      });

    });
  }

}
