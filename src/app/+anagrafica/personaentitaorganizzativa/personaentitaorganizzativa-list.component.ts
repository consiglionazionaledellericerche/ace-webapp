import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListCsvComponent} from '../../common/controller/common-csv-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {PersonaEntitaOrganizzativa} from './personaentitaorganizzativa.model';
import {PersonaEntitaOrganizzativaService} from './personaentitaorganizzativa.service';
import {Select2Template} from '../../common/template/select2-template';
import {PersonaService} from '../persona/persona.service';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {ConfigService} from '../../core/config.service';
import {HttpClient} from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import { TipoAppartenenza } from './tiporelazione.enum';

@Component({
  selector: 'app-personaentitaorganizzativa',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './personaentitaorganizzativa-list.component.html'
})
export class PersonaEntitaOrganizzativaListComponent extends CommonListCsvComponent<PersonaEntitaOrganizzativa> implements OnInit {

  public items: PersonaEntitaOrganizzativa[] = [];

  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public personaSelect2 = Select2Template.persona;
  public personaBuilder = JsonBaseBuilder.jsonToPersona;

  public tipiAppartenenza = TipoAppartenenza.values();

  public constructor(public service: PersonaEntitaOrganizzativaService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, configService, httpClient, apiMessageService);
  }

  public setItems(items: PersonaEntitaOrganizzativa[]) {
    this.items = items;
  }

  public getItems(): PersonaEntitaOrganizzativa[] {
    return this.items;
  }

  public isFilterPresent(): Boolean {
    let filter = this.filterFormValue();
    return filter.persona || filter.entitaorganizzativa;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(null),
      tipoAppartenenza: new FormControl(null),
      data: new FormControl(new Date()),
    });
  }

}
