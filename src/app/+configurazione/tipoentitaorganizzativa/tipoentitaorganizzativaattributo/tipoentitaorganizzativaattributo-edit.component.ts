import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import 'rxjs/add/observable/timer';
import {CommonEditComponent} from '../../../common/controller/common-edit.component';
import {TipoEntitaOrganizzativaAttributo} from './tipoentitaorganizzativaattributo.model';
import {TipoEntitaOrganizzativaAttributoService} from './tipoentitaorganizzativaattributo.service';
import {UniqueFieldValidator} from '../../../common/validation/uniquefield-validator.model';
import {TipoAttributo} from '../../../common/model/tipoattributo.enum';

@Component({
  selector: 'app-tipoentitaorganizzativaattributo-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity"
                            [translationPrefix]="'tipoentitaorganizzativaattributo'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="nome" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>
      <app-control-select-model formControlName="tipo"
                                [allowClear]="true"
                                [placeholder]="'Seleziona tipo attributo'"
                                [enums]="tipiAttributo"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"
      ></app-control-select-model>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()"
                       [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoEntitaOrganizzativaAttributoEditComponent extends CommonEditComponent<TipoEntitaOrganizzativaAttributo> implements OnInit {

  public entity: TipoEntitaOrganizzativaAttributo;

  public tipiAttributo = TipoAttributo.values();

  public constructor(protected service: TipoEntitaOrganizzativaAttributoService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativaAttributo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoEntitaOrganizzativaAttributo) {

    const nomeUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaAttributoService, 'existingNome');

    this.form = new FormGroup({
      id: new FormControl(id),
      nome: new FormControl(entity.nome, [Validators.required], [nomeUnique.validator.bind(nomeUnique)]),
      tipo: new FormControl(entity.tipo, [Validators.required])
    });
  }

  public buildCreateForm() {

    const nomeUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaAttributoService, 'existingNome');

    this.form = new FormGroup({
      nome: new FormControl(null, [Validators.required], [nomeUnique.validator.bind(nomeUnique)]),
      tipo: new FormControl(null, [Validators.required]),
    });
  }

  public buildInstance(): TipoEntitaOrganizzativaAttributo {
    return new TipoEntitaOrganizzativaAttributo(this.form.value.id,
      this.form.value.nome,
      this.form.value.tipo);
  }

}
