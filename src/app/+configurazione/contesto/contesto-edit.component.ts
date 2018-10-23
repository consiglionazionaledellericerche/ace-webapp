import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ContestoService} from './contesto.service';
import {Contesto} from './contesto.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';

@Component({
  selector: 'app-contesto-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'contesto'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla" [focus]="true"></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class ContestoEditComponent extends CommonEditComponent<Contesto> implements OnInit {

  public entity: Contesto;

  public constructor(protected service: ContestoService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: Contesto) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Contesto) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)])
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl('', [Validators.required], [siglaUnique.validator.bind(siglaUnique)])
    });
  }

  public buildInstance(): Contesto {
    return new Contesto(this.form.value.id, this.form.value.descr, this.form.value.sigla);
  }

}
