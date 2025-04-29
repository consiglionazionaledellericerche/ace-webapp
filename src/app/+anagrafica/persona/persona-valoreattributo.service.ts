import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import {Router} from '@angular/router';
import {ConfigService} from '../../core/config.service';
import { PersonaService } from './persona.service';

@Injectable()
export class PersonaValoreAttributoService extends PersonaService {

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }
  
  protected getUpdate(): string {
    return '/modificavaloreattributo';  
  }
}
