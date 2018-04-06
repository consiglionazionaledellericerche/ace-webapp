import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../common/validation/validation-helper';

@Component({
  selector: 'app-tipoentitaorganizzativa-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'tipoentitaorganizzativa'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-datepicker formControlName="inizioValidita"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"
      ></app-control-datepicker>

      <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoEntitaOrganizzativaEditComponent extends CommonEditComponent<TipoEntitaOrganizzativa> implements OnInit {

  public entity: TipoEntitaOrganizzativa;


  public constructor(protected service: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoEntitaOrganizzativa) {
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)]),
      inizioValidita: new FormControl(entity.getInizio(), [Validators.required]),
      fineValidita: new FormControl(entity.getFine())
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
      inizioValidita: new FormControl(null, [Validators.required]),
      fineValidita: new FormControl(null)
    });
  }

  public buildInstance(): TipoEntitaOrganizzativa {
    return new TipoEntitaOrganizzativa(this.form.value.id, this.form.value.descr, this.form.value.inizioValidita,
      this.form.value.fineValidita);
  }

  public descrUnique(control: FormControl) {
    return Observable.timer(600).switchMap(() => {
      const id = this.entity ? this.entity.getId() : null;
      return this.service.existing(control.value, id).map(result => {
        return result ? Observable.of(ValidationHelper.getValidator(ValidationHelper.UNIQUE_FIELD)) : null;
      });
    });
  }
}
