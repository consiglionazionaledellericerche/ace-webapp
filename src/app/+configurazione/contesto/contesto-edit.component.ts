import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ContestoService} from './contesto.service';
import {Contesto} from './contesto.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {Select2Template} from '../../common/template/select2-template';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {Ruolo} from '../ruolo/ruolo.model';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import {RuoloService} from '../ruolo/ruolo.service';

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
      
      <app-control-checkbox formControlName="indennita" [label]="'indennita'"></app-control-checkbox>

      <app-control-select-model
          [multiple]="true"
          [template]="ruoloTemplate"
          [label]="'Ruoli'"
          [placeholder]="'Selezione uno o più ruoli di questo contesto'"
          [allowClear]="true"
          [items]="ruoli"
          formControlName="ruoli"
      >
      </app-control-select-model>      

      <app-control-select-model
          [multiple]="true"
          [template]="ruoloTemplate"
          [label]="'Ruoli Gestore'"
          [placeholder]="'Selezione uno o più ruoli gestori di questo contesto'"
          [allowClear]="true"
          [items]="ruoliGestore"
          formControlName="ruoliGestore"
      >
      </app-control-select-model>

      <app-control-select-model
          [multiple]="true"
          [template]="ruoloTemplate"
          [label]="'Ruoli Manager'"
          [placeholder]="'Selezione uno o più ruoli manager di questo contesto'"
          [allowClear]="true"
          [items]="ruoliManager"
          formControlName="ruoliManager"
      >
      </app-control-select-model>


      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class ContestoEditComponent extends CommonEditComponent<Contesto> implements OnInit {

  public entity: Contesto;

  public ruoloTemplate = Select2Template.ruolo;

  public ruoli: Ruolo[] = [];

  public ruoliGestore: Ruolo[] = [];

  public ruoliManager: Ruolo[] = [];

  public constructor(protected service: ContestoService,
                     protected ruoloService: RuoloService,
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
    // debugger;
    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      indennita: new FormControl(entity.indennita, [Validators.required]),
      ruoli: new FormControl(this.ruoli.filter(rm => entity.ruoli.includes(rm.getId()))),
      ruoliGestore: new FormControl(this.ruoliGestore.filter(rm => entity.ruoliGestore.includes(rm.getId()))),
      ruoliManager: new FormControl(this.ruoliManager.filter(rm => entity.ruoliManager.includes(rm.getId())))
    });
    // debugger;
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, ContestoService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl('', [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl('', [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      indennita: new FormControl(false, [Validators.required]),
      ruoli: new FormControl([]),
      ruoliGestore: new FormControl([]),
      ruoliManager: new FormControl([])
    });
  }

  public buildInstance(): Contesto {
    // debugger;
    return new Contesto(this.form.value.id, this.form.value.descr, this.form.value.sigla,this.form.value.indennita,this.form.value.ruoli, this.form.value.ruoliGestore, this.form.value.ruoliManager);
  }

  public beforeFormCreation(): Observable<any> {
    return this.ruoloService.getAll().pipe(
        map(ruoli => {
          this.ruoli = ruoli;
          this.ruoliGestore = ruoli;
          this.ruoliManager = ruoli;
        })
    );


    // .pipe(switchMap(
    //     (ruoli) => {
    //       this.ruoliManager = ruoli;
    //       return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap(
    //           (tipiEntitaOrganizzatia) => {
    //             this.tipiEntitaOrganizzativa = tipiEntitaOrganizzatia;
    //             return this.service.getAll().pipe(switchMap((ruoli) => {
    //               this.ruoliPadre = ruoli;
    //               if (this.entity && this.entity.padre) {
    //                 return this.service.getById(this.entity.padre).pipe(map((ruolo) => {
    //                   this.padre = ruolo;
    //                 }));
    //               }
    //               return observableOf(null);
    //             }));
    //           }));
    //     }));
  }

}
