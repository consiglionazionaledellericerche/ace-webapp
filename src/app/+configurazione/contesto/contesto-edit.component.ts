import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ContestoService} from './contesto.service';
import {Contesto} from './contesto.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../common/validation/validation-helper';

@Component({
  selector: 'app-contesto-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'contesto'"></app-edit-header-layout>

    <app-form-validation-error-layout [form]="form"></app-form-validation-error-layout>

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
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Contesto) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Contesto) {
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [this.siglaUnique.bind(this)])
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
      sigla: new FormControl('', [Validators.required], [this.siglaUnique.bind(this)])
    });
  }

  public buildInstance(): Contesto {
    return new Contesto(this.form.value.id, this.form.value.descr, this.form.value.sigla);
  }

  public descrUnique(control: FormControl) {
    return Observable.timer(600).switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existingDescr(control.value, id).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }

  public siglaUnique(control: FormControl) {
    return Observable.timer(600).switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existingSigla(control.value, id).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }
}
