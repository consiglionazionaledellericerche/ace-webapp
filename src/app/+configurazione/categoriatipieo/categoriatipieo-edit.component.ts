
import {of as observableOf, Observable} from 'rxjs';

import {switchMap} from 'rxjs/operators';
import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {CategoriaTipiEo} from './categoriatipieo.model';
import {CategoriaTipiEoService} from './categoriatipieo.service';

@Component({
    selector: 'app-categoriatipieo-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'categoriatipieo'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla"></app-control-text>

      <app-control-select-model
          [multiple]="true"
          [label]="'Tipi entita organizzativa'"
          [placeholder]="'Associa tipi entita organizzativa'"
          [allowClear]="true"
          [items]="tipi"
          formControlName="tipi"
      >
      </app-control-select-model>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `,
    standalone: false
})
export class CategoriaTipiEoEditComponent extends CommonEditComponent<CategoriaTipiEo> implements OnInit {

  public entity: CategoriaTipiEo;

  public tipi: TipoEntitaOrganizzativa[];

  public constructor(protected service: CategoriaTipiEoService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: CategoriaTipiEo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: CategoriaTipiEo) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, CategoriaTipiEoService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, CategoriaTipiEoService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      tipi: new FormControl(entity.tipi)
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, CategoriaTipiEoService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, CategoriaTipiEoService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(null, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      tipi: new FormControl([])
    });
  }

  public buildInstance(): CategoriaTipiEo {
    return new CategoriaTipiEo(this.form.value.id,
        this.form.value.descr,
        this.form.value.sigla,
        this.form.value.tipi
    );
  }

  public beforeFormCreation(): Observable<any> {
    return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap(
      (tipiEntitaOrganizzativa) => {
        this.tipi = tipiEntitaOrganizzativa;
        return observableOf(null);
      }));
  }
}
