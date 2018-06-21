import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';

@Component({
  selector: 'app-tipoentitaorganizzativa-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'tipoentitaorganizzativa'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"
                        [appendText]="'*'"
                        [ttipAppend]="'required' | translate"
      ></app-control-text>

      <app-control-text formControlName="sigla"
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
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: TipoEntitaOrganizzativa) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoEntitaOrganizzativa) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      inizioValidita: new FormControl(entity.getInizio(), [Validators.required]),
      fineValidita: new FormControl(entity.getFine())
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity,
      TipoEntitaOrganizzativaService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(null, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      inizioValidita: new FormControl(null, [Validators.required]),
      fineValidita: new FormControl(null)
    });
  }

  public buildInstance(): TipoEntitaOrganizzativa {
    return new TipoEntitaOrganizzativa(this.form.value.id,
      this.form.value.descr,
      this.form.value.sigla,
      this.form.value.inizioValidita,
      this.form.value.fineValidita);
  }

}
