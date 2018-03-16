import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';

@Component({
  selector: 'app-entitaorganizzativa-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'entitaorganizzativa'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="denominazione" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text formControlName="denominazionebreve"></app-control-text>

      <app-control-select-model
        [label]="'Tipo'"
        [items]="tipi"
        [minWidth]="'314px'"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        formControlName="tipo"
      >
      </app-control-select-model>

      <app-control-text formControlName="sigla"></app-control-text>

      <app-control-text formControlName="idnsip"
                        [append]="'info'" [ttipAppend]="'nsip.info' | translate"
      ></app-control-text>

      <app-control-text formControlName="cdsuo"
                        [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"
      ></app-control-text>

      <app-control-text formControlName="carattere"></app-control-text>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="iniziovalidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="finevalidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class EntitaOrganizzativaEditComponent extends CommonEditComponent<EntitaOrganizzativa> implements OnInit {

  public entity: EntitaOrganizzativa;

  public tipi: TipoEntitaOrganizzativa[];

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: EntitaOrganizzativa) {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        id: new FormControl(id),
        denominazione: new FormControl(entity.denominazione, [Validators.required]),
        denominazionebreve: new FormControl(entity.denominazionebreve),
        sigla: new FormControl(entity.sigla),
        idnsip: new FormControl(entity.idnsip, [Validators.required, Validators.minLength(6), Validators.maxLength(6)]),
        cdsuo: new FormControl(entity.cdsuo, [Validators.required, Validators.minLength(6), Validators.maxLength(6)]),
        iniziovalidita: new FormControl(entity.getInizio()),
        finevalidita: new FormControl(entity.getFine()),
        carattere: new FormControl(entity.carattere),
        tipo: new FormControl(entity.tipo)
      });
    });
  }

  public buildCreateForm() {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        denominazione: new FormControl('', [Validators.required]),
        denominazionebreve: new FormControl(''),
        sigla: new FormControl(''),
        idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        cdsuo: new FormControl(null,  [Validators.minLength(6), Validators.maxLength(6)]),
        iniziovalidita: new FormControl(''),
        finevalidita: new FormControl(''),
        carattere: new FormControl(''),
        tipo: new FormControl(this.tipi[0])
      });
    });
  }

  public buildInstance(): EntitaOrganizzativa {
    return new EntitaOrganizzativa(this.form.value.id,
      this.form.value.denominazione,
      this.form.value.denominazionebreve,
      this.form.value.sigla,
      this.form.value.idnsip,
      this.form.value.cdsuo,
      this.form.value.iniziovalidita,
      this.form.value.finevalidita,
      this.form.value.carattere,
      this.form.value.tipo,
      null
    );
  }

}
