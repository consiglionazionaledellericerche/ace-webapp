import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {FasciaService} from './fascia.service';
import {Fascia} from './fascia.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';

@Component({
    selector: 'app-fascia-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'fascia'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text 
          formControlName="descr" 
          [focus]="true"           
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text 
          formControlName="sigla"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text 
          formControlName="importoIndennita" 
          [type]="'number'" 
      ></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>
    </form>

  `,
    standalone: false
})
export class FasciaEditComponent extends CommonEditComponent<Fascia> implements OnInit {

  public entity: Fascia;

  public constructor(protected service: FasciaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: Fascia) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Fascia) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, FasciaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, FasciaService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      importoIndennita: new FormControl(entity.importoIndennita)
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, FasciaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, FasciaService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(null, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      importoIndennita: new FormControl('')
    });
  }

  public buildInstance(): Fascia {
    return new Fascia(this.form.value.id,
        this.form.value.descr,
        this.form.value.sigla,
        this.form.value.importoIndennita
    );
  }
}