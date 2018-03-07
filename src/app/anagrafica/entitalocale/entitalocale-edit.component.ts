import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaLocaleService} from './entitalocale.service';
import {EntitaLocale} from './entitalocale.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaLocaleService} from '../../configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../configurazione/tipoentitalocale/tipoentitalocale.model';

@Component({
  selector: 'app-entitalocale-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'entitalocale'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="codiceIstat"></app-control-text>

      <app-control-select-model
        [label]="'Tipo'"
        [items]="tipi"
        [minWidth]="'314px'"
        formControlName="tipo"
        [allowClear]="true"
        [placeholder]="'Aggiungi tipologia'"
        [prependText]="'*'"
        [ttip]="'required'"
      >
      </app-control-select-model>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="inizioValidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="fineValidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class EntitaLocaleEditComponent extends CommonEditComponent<EntitaLocale> implements OnInit {

  public entity: EntitaLocale;

  public tipi: TipoEntitaLocale[];

  public constructor(protected service: EntitaLocaleService,
                     protected tipoService: TipoEntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaLocale) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: EntitaLocale) {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        id: new FormControl(id),
        descr: new FormControl(entity.descr),
        tipo: new FormControl(entity.tipo),
        codiceIstat: new FormControl(entity.codiceIstat),
        inizioValidita: new FormControl(entity.getInizio()),
        fineValidita: new FormControl(entity.getFine())
      });
    });
  }

  public buildCreateForm() {
    this.tipoService.getAll().subscribe( (result) => {
      this.tipi = result;
      this.form = new FormGroup({
        descr: new FormControl(''),
        tipo: new FormControl(''),
        codiceIstat: new FormControl(''),
        inizioValidita: new FormControl(''),
        fineValidita: new FormControl(''),
      });
    });
  }

  public buildInstance(): EntitaLocale {
    return new EntitaLocale(this.form.value.id,
      this.form.value.descr,
      this.form.value.tipo,
      this.form.value.codiceIstat,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      this.form.value.indirizziEntitaLocale,
      this.form.value.entitaOrganizzative
    );
  }

}
