
import {of as observableOf, timer as observableTimer, Observable} from 'rxjs';

import {map, switchMap} from 'rxjs/operators';
import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {TipoRuolo} from './tipo-ruolo.enum';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {Contesto} from '../contesto/contesto.model';
import {ContestoService} from '../contesto/contesto.service';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {Select2Template} from '../../common/template/select2-template';

@Component({
    selector: 'app-ruolo-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruolo'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text 
          formControlName="descr" 
          [focus]="true"           
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text 
          formControlName="sigla"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-select-model
          [items]="contesti"
          [template]="contestoTemplate"
          formControlName="contesto"
          [allowClear]="true"
          [placeholder]="'Seleziona il contesto di appartenenza'"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-select-model>

      <app-control-select-model 
          formControlName="tipoRuolo"
          [allowClear]="true"
          [placeholder]="'Seleziona il tipo di ruolo'"
          [enums]="tipiRuolo"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-select-model>

      <div *ngIf="this.form.value.tipoRuolo && !(this.form.value.tipoRuolo.isManagerContesto() || 
      this.form.value.tipoRuolo.isGestoreContesto() || this.form.value.tipoRuolo.isRuoloApplicativo())">
        <app-control-select-model
          [multiple]="true"
          [items]="contesti"
          [template]="contestoTemplate"
          formControlName="contestiVisualizzatore"
          [label]="'Visualizzato dai Contesti'"
          [allowClear]="true"
          [placeholder]="'Associa i contesti che possono visualizzare il ruolo'"
        ></app-control-select-model>
      </div>

      <div *ngIf="this.form.value.tipoRuolo && !(this.form.value.tipoRuolo.isManagerContesto())">
          <app-control-select-model
              [multiple]="true"
              [label]="'Tipi entita organizzativa'"
              [placeholder]="'Associa tipi entita organizzativa'"
              [allowClear]="true"
              [items]="tipiEntitaOrganizzativaItems"
              formControlName="tipiEntitaOrganizzativa"
          ></app-control-select-model>

          <app-control-checkbox formControlName="assegnabileGlobalmente"
                                [label]="'assegnabileGlobalmente'"></app-control-checkbox>

      </div>

      <app-control-checkbox *ngIf="this.form.value.contesto && this.form.value.contesto.isIstituzionale()"
            formControlName="soal"
            [label]="'gestioneSoal'"></app-control-checkbox>
  
      <div *ngIf="this.form.value.tipoRuolo && !this.form.value.tipoRuolo.isTipoGruppo() && !this.form.value.tipoRuolo.isManagerContesto()">
          <app-control-select-model
              [multiple]="true"
              [label]="'Assegnato al gruppo'"
              [placeholder]="'Assegna il ruolo al gruppo'"
              [allowClear]="true"
              [items]="gruppoRuoliAssegnabiliItems"
              [template]="ruoloTemplate"
              formControlName="ruoliGruppoAssegnati"
          ></app-control-select-model>
      </div>

      <div *ngIf="this.form.value.tipoRuolo && this.form.value.tipoRuolo.isTipoGruppo()">
          <app-control-select-model
              [multiple]="true"
              [label]="'Ruoli associati al gruppo'"
              [placeholder]="'Associa i ruoli al gruppo'"
              [allowClear]="true"
              [items]="ruoliAssociabiliItems"
              [template]="ruoloTemplate"
              formControlName="ruoliAssociati"
          ></app-control-select-model>

          <app-show-multi [label]="'ruoliAssegnati'" [template]="ruoloTemplate" [values]="entity.ruoliAssegnati"></app-show-multi>
      </div>
      
      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>
    </form>

  `,
    standalone: false
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public entity: Ruolo;

  public contestoTemplate = Select2Template.contesto;

  public ruoloTemplate = Select2Template.ruolo;

  public contesti: Contesto[];

  public tipiEntitaOrganizzativaItems: TipoEntitaOrganizzativa[];
  
  public ruoliAssociabiliItems: Ruolo[];

  public gruppoRuoliAssegnabiliItems: Ruolo[];

  public padre: Ruolo;

  public tipiRuolo = TipoRuolo.values();

  public constructor(protected service: RuoloService,
                     protected contestoService: ContestoService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Ruolo) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      assegnabileGlobalmente: new FormControl(entity.assegnabileGlobalmente),
      soal: new FormControl(entity.soal),
      ruoloPadre: new FormControl(this.padre),
      contesto: new FormControl(entity.contesto, [Validators.required]),
      tipoRuolo: new FormControl(entity.tipoRuolo, [Validators.required]),
      contestiVisualizzatore: new FormControl(entity.contestiVisualizzatore),
      tipiEntitaOrganizzativa: new FormControl(entity.tipiEntitaOrganizzativa),
      ruoliAssociati: new FormControl(entity.ruoliAssociati),
      ruoliGruppoAssociati: new FormControl(entity.ruoliGruppoAssociati),
      ruoliAssegnati: new FormControl(entity.ruoliAssegnati),
      ruoliGruppoAssegnati: new FormControl(entity.ruoliGruppoAssegnati)
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(null, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      assegnabileGlobalmente: new FormControl(false),
      soal: new FormControl(false),
      ruoloPadre: new FormControl(null),
      contesto: new FormControl(null),
      tipoRuolo: new FormControl(null),
      contestiVisualizzatore: new FormControl([]),
      tipiEntitaOrganizzativa: new FormControl([]),
      ruoliAssociati: new FormControl([]),
      ruoliGruppoAssociati: new FormControl([]),
      ruoliAssegnati: new FormControl([]),
      ruoliGruppoAssegnati: new FormControl([])
    });
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id,
        this.form.value.descr,
        this.form.value.sigla,
        this.form.value.ruoloPadre ? this.form.value.ruoloPadre.getId() : null,
        this.form.value.assegnabileGlobalmente,
        null,
        this.form.value.soal,
        this.form.value.contesto,
        this.form.value.tipoRuolo,
        this.form.value.contestiVisualizzatore,
        this.form.value.tipiEntitaOrganizzativa,
        this.form.value.ruoliAssociati,
        this.form.value.ruoliGruppoAssociati,
        this.form.value.ruoliAssegnati,
        this.form.value.ruoliGruppoAssegnati
    );
  }

  public beforeFormCreation(): Observable<any> {
    return this.contestoService.getAll().pipe(switchMap(
      (contesti) => {
        this.contesti = contesti;
      return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap((tipiEntitaOrganizzativa) => {
        this.tipiEntitaOrganizzativaItems = tipiEntitaOrganizzativa;
        return this.service.getAll().pipe(switchMap((ruoli) => {
          if (this.entity && this.entity.padre) {
            this.padre = ruoli.filter(ruolo=>ruolo.getId()==this.entity.padre)[0];
          }
          if (this.entity && this.entity.contesto) {
            return this.service.getAll().pipe(map((ruoli) => {
              this.ruoliAssociabiliItems = ruoli.filter(p=>p.tipoRuolo.isRuoloApplicativo()||p.tipoRuolo.isRuoloGenerico());
              this.gruppoRuoliAssegnabiliItems = ruoli.filter(p=>p.tipoRuolo.isTipoGruppo());
              this.gruppoRuoliAssegnabiliItems.push(...ruoli.filter(ruolo=>ruolo.tipoRuolo.isTipoGruppo &&
                this.entity.contesto.ruoliVisualizzati.filter(p=>p==ruolo.getId())[0]!==undefined));
              }));
          }
          return observableOf(null);
        }));
      }));
    }));
  }

  public completeEntityFetch(): Observable<any> {
    if (this.entity) {
      this.service.getRuoliAssegnati(this.entity.sigla).subscribe(ruoliAssegnati => {
        this.entity.ruoliAssegnati = ruoliAssegnati;
      });
    }
    return observableOf(null);
  }
}
