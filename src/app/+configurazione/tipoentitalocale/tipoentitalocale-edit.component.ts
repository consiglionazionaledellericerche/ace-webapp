import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoEntitaLocaleService} from './tipoentitalocale.service';
import {TipoEntitaLocale} from './tipoentitalocale.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import { switchMap, map } from 'rxjs/operators';
import { of } from 'rxjs';
import {timer as observableTimer, Observable} from 'rxjs';

import {ValidationHelper} from '../../common/validation/validation-helper';

@Component({
  selector: 'app-tipoentitalocale-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'tipoentitalocale'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoEntitaLocaleEditComponent extends CommonEditComponent<TipoEntitaLocale> implements OnInit {

  public entity: TipoEntitaLocale;


  public constructor(protected service: TipoEntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: TipoEntitaLocale) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoEntitaLocale) {
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)])
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)])
    });
  }

  public buildInstance(): TipoEntitaLocale {
    return new TipoEntitaLocale(this.form.value.id, this.form.value.descr);
  }

  public descrUnique(control: FormControl) {
    return observableTimer(600).pipe(switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existing(control.value, id).pipe(map(result => {
        return result ? of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      }));
    }));
  }
}
