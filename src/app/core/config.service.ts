import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Config} from './config.model';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs/Observable';

@Injectable()
export class ConfigService {

  public static CONFIG_URL = '/assets/config/config.json';

  public static URL_OAUTH = '/authentication/auth/oauth/token';

  public static USER_ROLES_URL = '/v1/ruolo/ruoliattivi/'

  public static API_BASE = '/api';

  public static ACE = '/ace';
  public static GEO = '/geo';

  private config: Config = null;

  constructor(private httpClient: HttpClient) {}

  public initializeConfiguration(): Observable<Config> {
    return this.httpClient.get<Config>(ConfigService.CONFIG_URL, {responseType: 'json'})
      .map(
        (config) => {
          this.config = config;
          if (this.config.gateway.indexOf('{') >= 0) {
            console.log('Run non dockerizzato, il gateway è prelevato dall\'environment');
            this.config.gateway = environment.zuul_uri;
          }
          console.log('Configurazione inizializzata correttamente');
          console.log('Il gateway è ' + this.config.gateway);
          return config;
        }
      );
  }

  getGateway(): Observable<string> {
    if (this.config) {
      return Observable.of(this.config.gateway);
    }
    return this.initializeConfiguration().map(
      (config) => {
        return config.gateway;
      }
    ).catch((error) => {
      console.error('La configurazione non è stata inizializzata');
      return Observable.of(null);
    });

  }

  getApiBase(): Observable<string> {
    return this.getGateway().map( gateway => {
      return gateway + ConfigService.API_BASE;
    });
  }

}
