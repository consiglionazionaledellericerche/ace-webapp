import {of as observableOf, Observable} from 'rxjs';
import {switchMap} from 'rxjs/operators';

import {ChangeDetectorRef, Component, OnInit, Optional, ViewChild} from '@angular/core';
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
import {Contesto} from '../../+configurazione/contesto/contesto.model';
import {ContestoService} from '../../+configurazione/contesto/contesto.service';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Persona} from '../persona/persona.model';
import {SiperRecapitoService} from '../../+siper/siperrecapito/siper-recapito.service';
import { FormTemplateSelectModelComponent } from '../../shared/tags/forms/form-template-select-model.component';
import {ServiceReg} from '../../auth/auth.module';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
    selector: 'app-ruolopersona-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs *ngIf="!isModal" [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruolopersona'" [isModal]="isModal"></app-edit-header-layout>
      
      <app-body-layout [isModal]="isModal">
        <app-attachment-list *ngIf="entity && entity.id" [entity]="entity" [serviceAttachment]="service" [uploadEnabled]="!isGestioneRuoliProvvisori" [deleteEnabled]="!isGestioneRuoliProvvisori"></app-attachment-list>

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
            [placeholder]="'Seleziona il contesto di appartenenza'"
            [allowClear]="true"
            [items]="contesti"
            [template]="contestoTemplate"
            [detailedLabel]="true"
            [appendText]="'*'"
            [ttipAppend]="'required' | translate"
            formControlName="contesto"
            [showAsList]="true"
            [disable]="entorgGerarchiaSearchId!=null"
            #selectContesto
            (onChangeEvent)="onChangeContesto($event)"
          ></app-control-select-model>

          <app-control-select-model
            [placeholder]="'Seleziona il ruolo'"
            [allowClear]="true"
            [items]="ruoli"
            [template]="ruoloTemplate"
            [detailedLabel]="true"
            [appendText]="'*'"
            [ttipAppend]="'required' | translate"
            formControlName="ruolo"
            [showAsList]="true"
            #selectRuolo
            (onChangeEvent)="onChangeRuolo($event)"
          ></app-control-select-model>


          <app-control-datepicker 
            [label]="'inizioValidita'" 
            formControlName="inizioValidita"
            (onChangeEvent)="onChangeInizioValidita($event)"
          ></app-control-datepicker>

          <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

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

          <app-control-text *ngIf="this.form.value.ruolo && this.form.value.ruolo.contesto.indennita" formControlName="importoIndennita" [type]="'number'" ></app-control-text>
          
          <app-control-checkbox *ngIf="this.form.value.ruolo && this.form.value.ruolo.soal" formControlName="soal" [label]="'soal'"></app-control-checkbox>

          <app-control-text formControlName="provvedimento"></app-control-text>

          <app-control-text formControlName="note"></app-control-text>
        </form>
      </app-body-layout>

      <app-footer-layout [isModal]="isModal">
        <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [queryParams]="crudBackFragment()" [entity]="entity" [isModal]="isModal" 
        [titleDelete]="getTitleButtonDelete()" [titleSave]="getTitleButtonSave()" (delete)="onDelete($event)" (save)="onSave($event)"></app-button-crud>
      </app-footer-layout>
    </div>
  `,
    standalone: false
})
export class RuoloPersonaEditComponent extends CommonEditComponent<RuoloPersona> implements OnInit {

  public personaBuilder = JsonBaseBuilder.jsonToPersona;
  public personaSelect2 = Select2Template.persona;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public ruoloTemplate = Select2Template.ruoloWithDetail;
  public contestoTemplate = Select2Template.contesto;

  @ViewChild('selectPersona') selectPersona: FormTemplateSelectModelComponent;
  @ViewChild('selectEntitaOrganizzativa') selectEntitaOrganizzativa: FormTemplateSelectModelComponent;
  @ViewChild('selectContesto') selectContesto: FormTemplateSelectModelComponent;
  @ViewChild('selectRuolo') selectRuolo: FormTemplateSelectModelComponent;

  public entity: RuoloPersona;

  public allRuoli: Ruolo[];
  public ruoli: Ruolo[];
  public contesti: Contesto[];
  public ruoloSingleton: Ruolo;

  public back;

  private today = new Date();
  
  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;

  public contestoSearch: Contesto;
  public contestoSearchId: number;

  private isGestioneRuoliProvvisori: boolean;
  public queryParams: any;


  public constructor(protected service: RuoloPersonaService,
                     protected ruoloService: RuoloService,
                     protected contestoService: ContestoService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected siperRecapitoService: SiperRecapitoService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: RuoloPersona) {
    this.entity = entity;
    this.onChangePersona(entity.persona);
  }

  public buildUpdateForm(id: number, entity: RuoloPersona) {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.contestoSearchId = queryParams['contestoSearchId'];
      this.back = queryParams['back'];
    });
    if (entity.ruolo) {
      this.ruoli = this.allRuoli.filter( ruolo => ruolo.contesto.getId() == entity.ruolo.contesto.getId());
    } else if (this.contestoSearchId) {
      this.contestoSearch = this.contesti.filter( contesto => contesto.getId() == this.contestoSearchId)[0];
      this.ruoli = this.allRuoli.filter( ruolo => ruolo.contesto.getId() == this.contestoSearchId);
    } else
      this.ruoli = this.allRuoli;
      
    if (!this.isModal)
      this.route.parent.data.subscribe(value=>this.isGestioneRuoliProvvisori=(value["service"]===ServiceReg.RUOLO_PERSONA_PROVV));

    this.form = new FormGroup({
      id: new FormControl(id),
      persona: new FormControl(entity.persona, [Validators.required]),
      contesto: new FormControl(entity.ruolo.contesto,  [Validators.required]),
      ruolo: new FormControl(entity.ruolo, [Validators.required]),
      entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
      note: new FormControl(entity.note),
      provvedimento: new FormControl(entity.provvedimento),
      indennita: new FormControl(entity.indennita),
      importoIndennita: new FormControl(entity.importoIndennita),
      soal: new FormControl(entity.soal),
      inizioValidita: new FormControl(entity.getInizio()),
      fineValidita: new FormControl(entity.getFine()),
    });
  }

  public buildCreateForm() {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.back = queryParams['back'];
      this.contestoSearchId = queryParams['contestoSearchId'];
    });
    if (this.queryParams) {
      this.entorgGerarchiaSearchId = this.queryParams['entorgGerarchiaSearchId'];
      this.contestoSearchId = this.queryParams['contestoSearchId'];
      this.back = this.queryParams['back'];
    }
    if (this.contestoSearchId) {
      this.contestoSearch = this.contesti.filter( contesto => contesto.getId() == this.contestoSearchId)[0];
      this.ruoli = this.allRuoli.filter( ruolo => ruolo.contesto.getId() == this.contestoSearchId);
      if (this.ruoli.length == 1) {
        this.ruoloSingleton = this.ruoli[0];   
      }
    } else
      this.ruoli = this.allRuoli;

    if (this.entorgGerarchiaSearchId) {
      this.entitaOrganizzativaService.getById(this.entorgGerarchiaSearchId).subscribe((entity) => {
        this.form = new FormGroup({
          id: new FormControl(''),
          persona: new FormControl(null,  [Validators.required]),
          contesto: new FormControl(this.contestoSearch,  [Validators.required]),
          ruolo: new FormControl(this.ruoloSingleton, [Validators.required]),
          entitaorganizzativa: new FormControl(entity),
          note: new FormControl(''),
          provvedimento: new FormControl(''),
          indennita: new FormControl(true),
          importoIndennita: new FormControl(''),
          soal: new FormControl(false),
          inizioValidita: new FormControl(this.oggi()),
          fineValidita: new FormControl(null)
        });
      });
    } else {
      this.form = new FormGroup({
        id: new FormControl(''),
        persona: new FormControl(null,  [Validators.required]),
        contesto: new FormControl(this.contestoSearch, [Validators.required]),
        ruolo: new FormControl(this.ruoloSingleton, [Validators.required]),
        entitaorganizzativa: new FormControl(this.entorgGerarchiaSearch),
        note: new FormControl(''),
        provvedimento: new FormControl(''),
        indennita: new FormControl(true),
        importoIndennita: new FormControl(''),
        soal: new FormControl(false),
        inizioValidita: new FormControl(this.oggi()),
        fineValidita: new FormControl(null)
      });
    }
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
      this.form.value.importoIndennita,
      this.form.value.soal,
      null,
      null
    );
  }

  public crudBackFragment(): {} {
    if (this.entorgGerarchiaSearchId)
      return { 
        'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId,
        'contestoSearchId': this.contestoSearchId,
        'back': 1
      };
    return super.crudBackFragment();
  }

  public crudBackRoute(): string {
    if (this.entorgGerarchiaSearchId)
      return '..'; 
    return super.crudBackRoute();
  }

  /** data di inizio proposta per una nuova assegnazione: oggi, senza orario */
  private oggi(): Date {
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    return oggi;
  }

  getParamDataInizioValidita() {  
    if (this.form.value.inizioValidita === null || this.form.value.inizioValidita === undefined)
      return this.today;
    else
      return this.form.value.inizioValidita;
  }

  public onChangePersona(persona: Persona) {
    if (!persona.siperRecapito && persona.matricola) {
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

  public onChangeContesto(contesto: Contesto) {
    if (contesto!=null && contesto!=undefined) {
      this.ruoli = this.allRuoli.filter( ruolo => ruolo.contesto.getId() == contesto.getId());
      if (this.form.value.ruolo!==null && this.form.value.ruolo!==undefined && this.form.value.ruolo.contesto.getId() !== contesto.getId())
        this.selectRuolo.unselect(this.selectRuolo.selected);
      this.selectRuolo.ngOnInit();
    } else {
      this.selectRuolo.unselect(this.selectRuolo.selected);
      this.ruoli = this.allRuoli;
    }
  }

  public onChangeRuolo(ruolo: Ruolo) {
    if (ruolo!=null && ruolo!=undefined) {
      this.selectContesto.selected = ruolo.contesto;
      this.selectContesto.completeOnChange();
    }
  }

  public beforeFormCreation(): Observable<any> {
    return this.contestoService.getAll().pipe(switchMap(
      (contesti) => {
        this.contesti = contesti;
        return this.ruoloService.getRuoliDelegabili().pipe(switchMap(
          (ruoli) => {
            this.allRuoli = ruoli;
            return observableOf(null);
        }));
    }));
  }

  getTitleButtonDelete() {
    if (this.isGestioneRuoliProvvisori)
      return 'noLavorabile'; 
    return 'delete'
  }

  getTitleButtonSave() {
    if (this.isGestioneRuoliProvvisori)
      return 'consolida'; 
    return 'save'
  }
}
