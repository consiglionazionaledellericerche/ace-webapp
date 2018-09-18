
import {of as observableOf, timer as observableTimer, Observable} from 'rxjs';

import {map, switchMap} from 'rxjs/operators';
import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';


import {ValidationHelper} from '../../common/validation/validation-helper';
import {Contesto} from '../contesto/contesto.model';
import {ContestoService} from '../contesto/contesto.service';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';

@Component({
  selector: 'app-ruolo-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruolo'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla" [focus]="true"></app-control-text>

      <app-control-select-model
          [items]="ruoliPadre"
          formControlName="ruoloPadre"
          [allowClear]="true"
          [placeholder]="'Specifica ruolo padre'"
      ></app-control-select-model>

      <app-control-select-model
          [multiple]="true"
          [label]="'Contesti'"
          [placeholder]="'Associa contesti'"
          [allowClear]="true"
          [items]="contesti"
          formControlName="contesti"
      >
      </app-control-select-model>

      <app-control-select-model
          [multiple]="true"
          [label]="'Tipi entita organizzativa'"
          [placeholder]="'Associa tipi entita organizzativa'"
          [allowClear]="true"
          [items]="tipiEntitaOrganizzativa"
          formControlName="tipiEntitaOrganizzativa"
      >
      </app-control-select-model>

      <app-control-checkbox formControlName="assegnabileGlobalmente"
                            [label]="'assegnabileGlobalmente'"></app-control-checkbox>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public entity: Ruolo;

  public contesti: Contesto[];

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public ruoliPadre: Ruolo[];

  public padre: Ruolo;

  public constructor(protected service: RuoloService,
                     protected contestoService: ContestoService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Ruolo) {
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [this.siglaUnique.bind(this)]),
      assegnabileGlobalmente: new FormControl(entity.assegnabileGlobalmente),
      ruoloPadre: new FormControl(this.padre),
      contesti: new FormControl(entity.contesti),
      tipiEntitaOrganizzativa: new FormControl(entity.tipiEntitaOrganizzativa)
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [this.descrUnique.bind(this)]),
      sigla: new FormControl(null, [Validators.required], [this.siglaUnique.bind(this)]),
      assegnabileGlobalmente: new FormControl(false),
      ruoloPadre: new FormControl(null),
      contesti: new FormControl([]),
      tipiEntitaOrganizzativa: new FormControl([])
    });
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id,
        this.form.value.descr,
        this.form.value.sigla,
        this.form.value.ruoloPadre ? this.form.value.ruoloPadre.getId() : null,
        this.form.value.assegnabileGlobalmente,
        this.form.value.contesti,
        this.form.value.tipiEntitaOrganizzativa
    );
  }

  public descrUnique(control: FormControl) {
    return observableTimer(600).pipe(switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existingDescr(control.value, id).pipe(map(result => {
        return result ? observableOf(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      }));
    }));
  }

  public siglaUnique(control: FormControl) {
    return observableTimer(600).pipe(switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existingSigla(control.value, id).pipe(map(result => {
        return result ? observableOf(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      }));
    }));
  }

  public beforeFormCreation(): Observable<any> {
    return this.contestoService.getAll().pipe(switchMap(
        (contesti) => {
          this.contesti = contesti;
          return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap(
              (tipiEntitaOrganizzatia) => {
                this.tipiEntitaOrganizzativa = tipiEntitaOrganizzatia;
                return this.service.getAll().pipe(switchMap((ruoli) => {
                  this.ruoliPadre = ruoli;
                  if (this.entity && this.entity.padre) {
                    return this.service.getById(this.entity.padre).pipe(map((ruolo) => {
                      this.padre = ruolo;
                    }));
                  }
                  return observableOf(null);
                }));
              }));
        }));
  }
}
