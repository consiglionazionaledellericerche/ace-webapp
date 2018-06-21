import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

import 'rxjs/add/observable/of';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import {Router} from '@angular/router';
import {GerarchiaTreeWizard} from './gerarchia-tree-wizard.model';
import {CommonService} from '../../../common/controller/common.service';
import {ApiMessageService} from '../../../core/api-message.service';
import {ConfigService} from '../../../core/config.service';
import {MODULE_ANAGRAFICA} from '../../../app-routing.module';

@Injectable()
export class GerarchiaTreeWizardService extends CommonService<GerarchiaTreeWizard> {

  public static INTERNAL_ROUTE = 'tree-wizard';

  public static ROUTE = 'gerarchia/tree';
  public static RUOTE_ENTITA_ORGANIZZATIVA = 'entitaorganizzativa';
  public static BREADCRUMBS_LABEL = 'nuovaassociazione';

  public constructor(protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService,
                     protected router: Router,
                     protected configService: ConfigService) {
    super(httpClient, apiMessageService, router, configService);
  }

  public buildInstance(json: any): GerarchiaTreeWizard {
    const instance = new GerarchiaTreeWizard(null);
    instance.figlioId = json.figlio.id;
    return instance;
  }

  public getModule(): string {
    return MODULE_ANAGRAFICA;
  }

  public getApiService(): string {
    return ConfigService.ACE;
  }

  public getRoute(): string {
    return GerarchiaTreeWizardService.ROUTE;
  }
}
