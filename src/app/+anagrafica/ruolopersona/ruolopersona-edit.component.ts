import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloPersonaService} from './ruolopersona.service';
import {RuoloPersona} from './ruolopersona.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {PersonaService} from '../persona/persona.service';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Persona} from '../persona/persona.model';
import {SiperRecapitoService} from '../../+siper/siperrecapito/siper-recapito.service';
import { FormTemplateSelectModelComponent } from '../../shared/tags/forms/form-template-select-model.component';

@Component({
  selector: 'app-ruolopersona-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruolopersona'"></app-edit-header-layout>

      <!-- Form -->
      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">
        <app-control-select-model
          [path]="personaService.getSelect2Mapping()"
          [baseBuilder]="personaBuilder"
          [template]="personaSelect2"
          [appendText]="'*'"
          [placeholder]="'Seleziona persona'"
          [ttipAppend]="'required' | translate"
          formControlName="persona"
          [showAsList]="true"
          #selectPersona
          (onChangeEvent)="onChangePersona($event)"
        >
        </app-control-select-model>

        <app-control-select-model
          [placeholder]="'Seleziona il ruolo'"
          [items]="ruoli"
          [template]="ruoloTemplate"
          [detailedLabel]="true"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          formControlName="ruolo"
          [showAsList]="true"
        >
        </app-control-select-model>

        <app-control-select-model
          [path]="entitaOrganizzativaService.getSelect2Mapping()"
          [template]="entitaOrganizzativaSelect2"
          [baseBuilder]="entitaOrganizzativaBuilder"
          [placeholder]="'Seleziona entita organizzativa'"
          [allowClear]="true"
          [disable]="entorgGerarchiaSearchId!=null"
          [pathParams]="{'data': getParamDataInizioValidita()}"
          formControlName="entitaorganizzativa"
          [showAsList]="true"
          #selectEntitaOrganizzativa
          (onChangeEvent)="onChangeEntitaOrganizzativa($event)"
        >
        </app-control-select-model>

        <app-control-checkbox *ngIf="this.form.value.ruolo && this.form.value.ruolo.indennita" formControlName="indennita" [label]="'indennita'"></app-control-checkbox>

        <app-control-text *ngIf="this.form.value.ruolo && this.form.value.ruolo.indennita" formControlName="importoIndennita" [type]="'number'" ></app-control-text>
        
        <app-control-text formControlName="provvedimento"></app-control-text>

        <app-control-text formControlName="note"></app-control-text>

        <app-control-datepicker 
          [label]="'inizioValidita'" 
          formControlName="inizioValidita"
          (onChangeEvent)="onChangeInizioValidita($event)"
        ></app-control-datepicker>

        <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

        <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [queryParams]="getQueryParamsBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

      </form>
    </div>
  `
})
export class RuoloPersonaEditComponent extends CommonEditComponent<RuoloPersona> implements OnInit {

  public personaBuilder = JsonBaseBuilder.jsonToPersona;
  public personaSelect2 = Select2Template.persona;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public ruoloTemplate = Select2Template.ruoloWithDetail;
  @ViewChild('selectPersona', {static: false}) selectPersona: FormTemplateSelectModelComponent;
  @ViewChild('selectEntitaOrganizzativa', {static: false}) selectEntitaOrganizzativa: FormTemplateSelectModelComponent;

  public entity: RuoloPersona;

  public ruoli: Ruolo[];
  public back;

  private today = new Date();
  
  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;

  public constructor(protected service: RuoloPersonaService,
                     protected ruoloService: RuoloService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected siperRecapitoService: SiperRecapitoService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private changeDetector: ChangeDetectorRef) {
    super(service, router, route);
  }

  public setEntity(entity: RuoloPersona) {
    this.entity = entity;
    this.onChangePersona(entity.persona);
  }

  public buildUpdateForm(id: number, entity: RuoloPersona) {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.back = queryParams['back'];
    });
    this.ruoloService.getAll().subscribe( (result2) => {
      this.ruoli = result2;
      this.form = new FormGroup({
        id: new FormControl(id),
        persona: new FormControl(entity.persona, [Validators.required]),
        ruolo: new FormControl(entity.ruolo, [Validators.required]),
        entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
        note: new FormControl(entity.note),
        provvedimento: new FormControl(entity.provvedimento),
        indennita: new FormControl(entity.indennita),
        importoIndennita: new FormControl(entity.importoIndennita),
        inizioValidita: new FormControl(entity.getInizio()),
        fineValidita: new FormControl(entity.getFine()),
      });
    });
  }

  public buildCreateForm() {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.back = queryParams['back'];
    });
    this.ruoloService.getRuoliDelegabili().subscribe( (result2) => {
      this.ruoli = result2;
      if (this.entorgGerarchiaSearchId) {
        this.entitaOrganizzativaService.getById(this.entorgGerarchiaSearchId).subscribe((entity) => {
          this.form = new FormGroup({
            id: new FormControl(''),
            persona: new FormControl(null,  [Validators.required]),
            ruolo: new FormControl(this.ruoli[0], [Validators.required]),
            entitaorganizzativa: new FormControl(entity),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            indennita: new FormControl(true),
            importoIndennita: new FormControl(''),
            inizioValidita: new FormControl(null),
            fineValidita: new FormControl(null)
          });
        });
      } else {
        this.form = new FormGroup({
          id: new FormControl(''),
          persona: new FormControl(null,  [Validators.required]),
          ruolo: new FormControl(null, [Validators.required]),
          entitaorganizzativa: new FormControl(this.entorgGerarchiaSearch),
          note: new FormControl(''),
          provvedimento: new FormControl(''),
          indennita: new FormControl(true),
          importoIndennita: new FormControl(''),
          inizioValidita: new FormControl(null),
          fineValidita: new FormControl(null)
        });
      }
    });
  }

  public buildInstance(): RuoloPersona {
    return new RuoloPersona(this.form.value.id,
      this.form.value.persona,
      this.form.value.ruolo,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      null,
      false,
      this.form.value.indennita,
      this.form.value.importoIndennita
    );
  }

  private getQueryParamsBack() {
    if (this.entorgGerarchiaSearchId)
      return { 
        'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId, 
        'back': 1
      };
    return {};
  }

  getParamDataInizioValidita() {  
    if (this.form.value.inizioValidita === null || this.form.value.inizioValidita === undefined)
      return this.today;
    else
      return this.form.value.inizioValidita;
  }

  public onChangePersona(persona: Persona) {
    if (!persona.siperRecapito) {
      this.siperRecapitoService.byMatricola(String(persona.matricola)).subscribe((result2) => {
        persona.siperRecapito = result2;
        if (this.selectPersona!==undefined) {
          this.selectPersona.selected = persona;
          this.selectPersona.ref.detectChanges();
        }
      });
    }
  }

  public onChangeInizioValidita(inizioValidita: String) {
    if (this.form.value.entitaorganizzativa!==null && this.form.value.entitaorganizzativa!==undefined) {
      this.form.value.entitaorganizzativa.validDateForFascia = inizioValidita;
      if (this.selectEntitaOrganizzativa!==undefined) {
        this.selectEntitaOrganizzativa.selected = this.form.value.entitaorganizzativa;
        this.selectEntitaOrganizzativa.ref.detectChanges();
      }
    }
  }

  public onChangeEntitaOrganizzativa(entitaOrganizzativa: EntitaOrganizzativa) {
    if (entitaOrganizzativa!=null && entitaOrganizzativa!=undefined) {
      if (this.form.value.inizioValidita!==null && this.form.value.inizioValidita!==undefined) {
        entitaOrganizzativa.validDateForFascia = this.form.value.inizioValidita;
        if (this.selectEntitaOrganizzativa!==undefined) {
          this.selectEntitaOrganizzativa.selected = this.form.value.entitaorganizzativa;
          this.selectEntitaOrganizzativa.ref.detectChanges();
        }
      }
    }
  }
}
