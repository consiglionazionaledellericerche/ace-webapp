import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchiaService} from './tipogerarchia.service';
import {TipoGerarchia} from './tipogerarchia.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {CategoriaGerarchia} from './categoria-gerarchia.enum';

@Component({
  selector: 'app-tipogerarchia-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'tipogerarchia'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"
                        [prependText]="'*'"
                        [ttip]="'required' | translate"></app-control-text>

      <app-control-text formControlName="sigla"
                        [prependText]="'*'"
                        [ttip]="'required' | translate"></app-control-text>

      <app-control-select-model formControlName="categoria"
                                [allowClear]="true"
                                [placeholder]="'Seleziona la categoria'"
                                [enums]="categorie"
                                [prependText]="'*'"
                                [ttip]="'required' | translate"
      ></app-control-select-model>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoGerarchiaEditComponent extends CommonEditComponent<TipoGerarchia> implements OnInit {

  public entity: TipoGerarchia;

  public categorie = CategoriaGerarchia.values();

  public constructor(protected service: TipoGerarchiaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     protected injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: TipoGerarchia) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoGerarchia) {
    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, TipoGerarchiaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, TipoGerarchiaService, 'existingSigla');
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(descrUnique)]),
      categoria: new FormControl(entity.categoria, [Validators.required])
    });
  }

  public buildCreateForm() {
    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, TipoGerarchiaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, TipoGerarchiaService, 'existingSigla');
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl('', [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      categoria: new FormControl(null, [Validators.required]),
    });
  }

  public buildInstance(): TipoGerarchia {
    return new TipoGerarchia(this.form.value.id,
      this.form.value.descr,
      this.form.value.sigla,
      this.form.value.categoria,
      null);
  }

}
