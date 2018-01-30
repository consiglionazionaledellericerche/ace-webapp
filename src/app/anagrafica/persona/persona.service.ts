import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {ApiMessageService} from '../../core/api-message.service';
import {CommonService} from '../../common/common.service';
import {Persona} from './persona.model';

@Injectable()
export class PersonaService extends CommonService<Persona> {

  public static ROUTE = 'persona';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(httpClient, apiMessageService);
  }

  public buildInstance(json: any): Persona {
    return new Persona(json.id,
      json.nome,
      json.cognome,
      json.matricola,
      json.sesso,
      json.dataNascita,
      json.codiceFiscale,
      json.username);
  }

  public getRequestMapping(): string {
    return '/' + PersonaService.ROUTE;
  }

  public getRoute(): string {
    return PersonaService.ROUTE;
  }

}
