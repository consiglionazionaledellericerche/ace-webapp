import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../common/validation/validation-helper';

@Component({
  selector: 'app-ruolo-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'ruolo'"></app-edit-header-layout>

    <alert *ngIf="form.errors" type="danger">
      <strong class="d-inline-block mb-1">Occorre correggere i seguenti errori:</strong>
      <span class="d-block" *ngFor="let error of form.errors">
        {{ error }}
      </span>
    </alert>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla" [focus]="true"></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public entity: Ruolo;

  public constructor(protected service: RuoloService,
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
      sigla: new FormControl(entity.sigla, [Validators.required], [this.siglaUnique.bind(this)])
    });
  }

  public buildCreateForm() {
    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
      sigla: new FormControl('', [Validators.required], [this.siglaUnique.bind(this)])
    });
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id, this.form.value.descr, this.form.value.sigla);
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
