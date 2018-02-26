import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Config} from './config.model';

@Injectable()
export class ConfigService {

  public static CONFIG_URL = '/assets/config/config.json';

  public static URL_OAUTH = '/api/authentication/auth/oauth/token';

  public static API_BASE = '/api/ace/v1';

  private config: Config = null;

  constructor(private httpClient: HttpClient) {}

  public initializeConfiguration() {
    this.httpClient.get<Config>(ConfigService.CONFIG_URL, {responseType: 'json'})
      .subscribe(
        (config) => {
          this.config = config;
          console.log('Configurazione inizializzata correttamente');
          console.log('Il gateway è ' + this.config.gateway);
        }
      );
  }

  getGateway(): string {
    if (this.config) {
      return this.config.gateway;
    }
    console.error('La configurazione non è stata inizializzata');
  }

  getApiBase(): string {
    return this.getGateway() + ConfigService.API_BASE;
  }
}
