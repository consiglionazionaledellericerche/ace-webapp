import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloUtenteService} from './ruoloutente.service';
import {RuoloUtente} from './ruoloutente.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {EntitaOrganizzativaService} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {RuoloService} from '../ruolo/ruolo.service';
import {Ruolo} from '../ruolo/ruolo.model';
import {Select2Template} from '../../common/template/select2-template';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {UtenteService} from '../utente/utente.service';
import {FormTemplateSelectModelComponent} from '../../shared/tags/forms/form-template-select-model.component';
import { EntitaOrganizzativa } from '@src/app/+anagrafica/entitaorganizzativa/entitaorganizzativa.model';

@Component({
  selector: 'app-ruoloutente-edit',
  template: `

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <!-- Header -->
      <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruoloutente'"></app-edit-header-layout>

      <!-- Form -->
      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

          <app-control-select-model
                  [path]="utenteService.getSelect2Mapping()"
                  [baseBuilder]="utenteBuilder"
                  [template]="utenteSelect2"
                  [appendText]="'*'"
                  [placeholder]="'Seleziona un utente'"
                  [ttipAppend]="'required' | translate"
                  formControlName="utente"
          >
          </app-control-select-model>

          <app-control-select-model
                  [items]="ruoli"
                  [placeholder]="'Seleziona il ruolo'"
                  [template]="ruoloTemplate"
                  [detailedLabel]="true"
                  [appendText]="'*'"
                  [ttipAppend]="'required' | translate"
                  formControlName="ruolo"
                  [showAsList]="true"
                  #selectRuolo
          >
          </app-control-select-model>

          <app-control-datepicker [label]="'inizioValidita'" formControlName="inizioValidita" (onChangeEvent)="onChangeInizioValidita($event)"
          ></app-control-datepicker>

          <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

          <app-control-select-model
                  [path]="entitaOrganizzativaService.getSelect2Mapping()"
                  [template]="entitaOrganizzativaSelect2"
                  [baseBuilder]="entitaOrganizzativaBuilder"
                  [appendText]="'*'"
                  [placeholder]="'Seleziona entita organizzativa'"
                  [ttipAppend]="'required' | translate"
                  [allowClear]="true"
                  formControlName="entitaorganizzativa"
                  #selectEntitaOrganizzativa
                  (onChangeEvent)="onChangeEntitaOrganizzativa($event)" >
          </app-control-select-model>

          <app-control-text *ngIf="this.form.value.ruolo && this.form.value.ruolo.contesto.indennita" formControlName="importoIndennita" [type]="'number'" ></app-control-text>
  
          <app-control-checkbox *ngIf="this.form.value.ruolo && this.form.value.ruolo.soal" formControlName="soal" [label]="'soal'"></app-control-checkbox>

          <app-control-text formControlName="provvedimento"></app-control-text>

          <app-control-text formControlName="note"></app-control-text>

          <app-control-checkbox formControlName="delega" [label]="'delega'"></app-control-checkbox>

          <app-show-boolean *ngIf="isEdit()" [label]="'Attivo'" [value]="entity.attivo"></app-show-boolean>

          <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

      </form>
  `
})
export class RuoloUtenteEditComponent extends CommonEditComponent<RuoloUtente> implements OnInit {

  public utenteBuilder = JsonBaseBuilder.jsonToUtente;
  public utenteSelect2 = Select2Template.utente;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public ruoloTemplate = Select2Template.ruoloWithDetail;

  public ruoloUtenteDelegante: RuoloUtente;

  public entity: RuoloUtente;

  public ruoli: Ruolo[];

  @ViewChild('selectEntitaOrganizzativa', {static: false}) selectEntitaOrganizzativa: FormTemplateSelectModelComponent;
  @ViewChild('selectRuolo', {static: false}) selectRuolo: FormTemplateSelectModelComponent;

  public constructor(protected service: RuoloUtenteService,
                     protected ruoloService: RuoloService,
                     protected utenteService: UtenteService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: RuoloUtente) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: RuoloUtente) {
    this.ruoloService.getAll().subscribe( (result2) => {
      this.ruoli = result2;
      this.form = new FormGroup({
        id: new FormControl(id),
        utente: new FormControl(entity.utente),
        ruolo: new FormControl(entity.ruolo),
        entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
        note: new FormControl(entity.note),
        provvedimento: new FormControl(entity.provvedimento),
        indennita: new FormControl(entity.indennita),
        importoIndennita: new FormControl(entity.importoIndennita),
        soal: new FormControl(entity.soal),
        attivo: new FormControl(entity.attivo),
        delega: new FormControl(entity.delega),
        inizioValidita: new FormControl(entity.getInizio()),
        fineValidita: new FormControl(entity.getFine()),
      });
    });
  }

  public buildCreateForm() {
    this.ruoloService.getAll().subscribe( (result2) => {
      this.ruoli = result2;
      this.form = new FormGroup({
        utente: new FormControl(null),
        ruolo: new FormControl(this.ruoli[0]),
        entitaorganizzativa: new FormControl(null),
        note: new FormControl(''),
        provvedimento: new FormControl(''),
        attivo: new FormControl(true),
        delega: new FormControl(false),
        indennita: new FormControl(true),
        importoIndennita: new FormControl(''),
        soal: new FormControl(false),
        inizioValidita: new FormControl(''),
        fineValidita: new FormControl('')
      });
    });
  }

  public buildInstance(): RuoloUtente {
    return new RuoloUtente(this.form.value.id,
      this.form.value.utente,
      this.form.value.ruolo,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.attivo,
      this.form.value.delega,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      this.form.value.indennita,
      this.form.value.importoIndennita,
      this.form.value.soal
    );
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
