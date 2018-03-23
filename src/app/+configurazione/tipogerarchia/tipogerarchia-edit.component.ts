import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchiaService} from './tipogerarchia.service';
import {TipoGerarchia} from './tipogerarchia.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../common/validation/validation-helper';

@Component({
  selector: 'app-tipogerarchia-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'tipogerarchia'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoGerarchiaEditComponent extends CommonEditComponent<TipoGerarchia> implements OnInit {

  public entity: TipoGerarchia;


  public constructor(protected service: TipoGerarchiaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: TipoGerarchia) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoGerarchia) {
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)])
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      // descr: new FormControl('', {validators: [Validators.required], asyncValidators: [this.descrUnique.bind(this)], updateOn: 'blur'} ),
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)])
    });
  }

  public buildInstance(): TipoGerarchia {
    return new TipoGerarchia(this.form.value.id, this.form.value.descr);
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
