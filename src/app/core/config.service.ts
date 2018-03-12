import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Config} from './config.model';
import {environment} from '../../environments/environment';

@Injectable()
export class ConfigService {

  public static CONFIG_URL = '/assets/config/config.json';

  public static URL_OAUTH = '/api/authentication/auth/oauth/token';

  public static API_BASE = '/api';

  public static ACE = '/ace';
  public static GEO = '/+geo';

  private config: Config = null;

  constructor(private httpClient: HttpClient) {}

  public initializeConfiguration() {
    this.httpClient.get<Config>(ConfigService.CONFIG_URL, {responseType: 'json'})
      .subscribe(
        (config) => {
          this.config = config;
          if (this.config.gateway.indexOf('{') >= 0) {
            console.log('Run non dockerizzato, il gateway è prelevato dall\'environment');
            this.config.gateway = environment.zuul_uri;
          }
          console.log('Configurazione inizializzata correttamente');
          console.log('Il gateway è ' + this.config.gateway);
        }
      );
  }

  getGateway(): string {
    if (this.config) {
      return this.config.gateway;
    }
    console.error('La +configurazione non è stata inizializzata');
  }

  getApiBase(): string {
    return this.getGateway() + ConfigService.API_BASE;
  }

}
