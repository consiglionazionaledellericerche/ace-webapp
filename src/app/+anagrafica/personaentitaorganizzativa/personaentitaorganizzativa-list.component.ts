import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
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
import { HttpClient } from '@angular/common/http';
import {ApiMessageService, MessageType} from '../../core/api-message.service';
import { TipoAppartenenza } from './tiporelazione.enum';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';
import { CommonModalListComponent } from '../../common/controller/common-modal-list.component';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PersonaEntitaOrganizzativaEditComponent } from './personaentitaorganizzativa-edit.component';
import { PersonaEntitaOrganizzativaShowComponent } from './personaentitaorganizzativa-show.component';

@Component({
    selector: 'app-personaentitaorganizzativa',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './personaentitaorganizzativa-list.component.html',
    standalone: false
})
export class PersonaEntitaOrganizzativaListComponent extends CommonModalListComponent<PersonaEntitaOrganizzativa> implements OnInit, CommonListCsvInterface<PersonaEntitaOrganizzativa> {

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
                     protected modalService: BsModalService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, modalService, apiMessageService);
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

  public getEditComponent() {
    return PersonaEntitaOrganizzativaEditComponent;
  };

  public getShowComponent() {
    return PersonaEntitaOrganizzativaShowComponent;
  };

}
