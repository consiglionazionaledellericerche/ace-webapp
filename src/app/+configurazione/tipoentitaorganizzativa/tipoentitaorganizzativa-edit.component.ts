import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {TipoEntitaOrganizzativaAttributoService
} from './tipoentitaorganizzativaattributo/tipoentitaorganizzativaattributo.service';
import {TipoEntitaOrganizzativaAttributoValoreService
} from './tipoentitaorganizzativaattributovalore/tipoentitaorganizzativaattributovalore.service';
import {CommonService} from '../../common/controller/common.service';
import {CommonAttributoValoreService} from '../../common/controller/common-attributo-valore.service';
import {CategoriaTipiEo} from '../categoriatipieo/categoriatipieo.model';
import {CategoriaTipiEoService} from '../categoriatipieo/categoriatipieo.service';
import {Observable, of as observableOf} from 'rxjs';
import {switchMap} from 'rxjs/operators';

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

      <app-control-colorpicker formControlName="colore"></app-control-colorpicker>

      <app-control-select-model
                [prependText]="'*'"
                [multiple]="true"
                [label]="'Categorie'"
                [placeholder]="'Associa categoria'"
                [allowClear]="true"
                [items]="categorieTipiEo"
                formControlName="categorie"
      >
      </app-control-select-model>

      <app-control-datepicker formControlName="inizioValidita"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"
      ></app-control-datepicker>

      <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

      <app-control-checkbox formControlName="fasciaRequired" [label]="'fasciaRequired'"></app-control-checkbox>

      <app-form-layout-attributi [attributiForm]="attributiForm" [attributi]="attributi"></app-form-layout-attributi>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>



  `,
    standalone: false
})
export class TipoEntitaOrganizzativaEditComponent extends CommonEditComponent<TipoEntitaOrganizzativa> implements OnInit {

  public entity: TipoEntitaOrganizzativa;

  public categorieTipiEo: CategoriaTipiEo[];

  public constructor(protected service: TipoEntitaOrganizzativaService,
                     protected attributoService: TipoEntitaOrganizzativaAttributoService,
                     protected attributoValoreService: TipoEntitaOrganizzativaAttributoValoreService,
                     protected categorieTipiEoService: CategoriaTipiEoService,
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
      colore: new FormControl(entity.colore),
      categorie: new FormControl(this.categorieTipiEoService.turnIdsIntoEntities(entity.categorie, this.categorieTipiEo)),
      inizioValidita: new FormControl(entity.getInizio(), [Validators.required]),
      fineValidita: new FormControl(entity.getFine()),
      fasciaRequired: new FormControl(entity.fasciaRequired)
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
      colore: new FormControl(null),
      categorie: new FormControl([]),
      inizioValidita: new FormControl(null, [Validators.required]),
      fineValidita: new FormControl(null),
      fasciaRequired: new FormControl(true)
    });
  }

  public buildInstance(): TipoEntitaOrganizzativa {
    return new TipoEntitaOrganizzativa(this.form.value.id,
      this.form.value.descr,
      this.form.value.sigla,
      this.form.value.colore,
      this.form.value.categorie,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      this.form.value.fasciaRequired);
  }

  public hasAttributes(): boolean {
    return true;
  }

  public getAttributoService(): CommonService<any> {
    return this.attributoService;
  }

  public getAttributoValoreService(): CommonAttributoValoreService<any> {
    return this.attributoValoreService;
  }

  public beforeFormCreation(): Observable<any> {
    return this.categorieTipiEoService.getAll().pipe(switchMap(
      (categorieTipiEo) => {
        this.categorieTipiEo = categorieTipiEo;
        return observableOf(null);
      }));
  }

}
