
import {of as observableOf, Observable} from 'rxjs';

import {map, catchError, switchMap} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Config} from './config.model';
import {environment} from '../../environments/environment';

@Injectable()
export class ConfigService {

  public static URL_OAUTH = '/authentication/auth/oauth/token';

  public static USER_ROLES_URL = '/v1/ruolo/ruoliattivi/'

  public static API_BASE = '/api';

  public static ACE = '/ace-webapp';
  public static GEO = '/geo-webapp';
  public static SIPER = '/siper-webapp';

  private config: Config = null;

  constructor(private httpClient: HttpClient) {}

  public initializeConfiguration(): Observable<Config> {
    return observableOf(new Config(environment.zuul_uri));
  }

  getGateway(): Observable<string> {
    if (this.config) {
      return observableOf(this.config.gateway);
    }
    return this.initializeConfiguration().pipe(map(
      (config) => {
        return config.gateway;
      }
    ),catchError((error) => {
      console.error('La configurazione non è stata inizializzata');
      return observableOf(null);
    }),);

  }

  getApiBase(): Observable<string> {
    return this.getGateway().pipe(map( gateway => {
      return gateway + ConfigService.API_BASE;
    }));
  }

  public performPCheckAbsolute(path: string): Observable<boolean> {

    path = path ? path : '';

    const params = new HttpParams().set('path', path);
    return this.getApiBase()
      .pipe(
        switchMap((apiBase) => {

          return this.httpClient.get<boolean>(apiBase + ConfigService.ACE + '/v1/pcheck', {params: params})
            .pipe(
              map((result) => {
                return result;
              }),
              catchError((error) => {
                return observableOf(null);
              })
            );
        })
      );
  }


}
