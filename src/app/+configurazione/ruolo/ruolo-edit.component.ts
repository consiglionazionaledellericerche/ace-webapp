import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import {Observable} from 'rxjs/Observable';
import 'rxjs/add/observable/timer';
import {ValidationHelper} from '../../common/validation/validation-helper';
import {Contesto} from '../contesto/contesto.model';
import {ContestoService} from '../contesto/contesto.service';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';

@Component({
  selector: 'app-ruolo-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'ruolo'"></app-edit-header-layout>

    <app-form-validation-error-layout [form]="form"></app-form-validation-error-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla" [focus]="true"></app-control-text>

      <app-control-select-model
        [multiple]="true"
        [label]="'Contesti'"
        [placeholder]="'Associa contesti'"
        [allowClear]="true"
        [items]="contesti"
        formControlName="contesti"
      >
      </app-control-select-model>

      <app-control-select-model
        [multiple]="true"
        [label]="'Tipi entita organizzativa'"
        [placeholder]="'Associa tipi entita organizzativa'"
        [allowClear]="true"
        [items]="tipiEntitaOrganizzativa"
        formControlName="tipiEntitaOrganizzativa"
      >
      </app-control-select-model>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public entity: Ruolo;

  public contesti: Contesto[];

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public constructor(protected service: RuoloService,
                     protected contestoService: ContestoService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Ruolo) {
    this.contestoService.getAll().subscribe(
      (contesti) => {
        this.contesti = contesti;
        this.tipoEntitaOrganizzativaService.getAll().subscribe(
          (tipiEntitaOrganizzatia) => {
            this.tipiEntitaOrganizzativa = tipiEntitaOrganizzatia;
            this.form = new FormGroup({
              id: new FormControl(id),
              descr: new FormControl(entity.descr, [Validators.required], [this.descrUnique.bind(this)]),
              sigla: new FormControl(entity.sigla, [Validators.required], [this.siglaUnique.bind(this)]),
              contesti: new FormControl(entity.contesti),
              tipiEntitaOrganizzativa: new FormControl(entity.tipiEntitaOrganizzativa)
            });
          }
        );
      }
    );
  }

  public buildCreateForm() {
    this.contestoService.getAll().subscribe(
      (contesti) => {
        this.contesti = contesti;
        this.tipoEntitaOrganizzativaService.getAll().subscribe(
          (tipiEntitaOrganizzatia) => {
            this.tipiEntitaOrganizzativa = tipiEntitaOrganizzatia;
            this.form = new FormGroup({
              descr: new FormControl('', [Validators.required], [this.descrUnique.bind(this)]),
              sigla: new FormControl('', [Validators.required], [this.siglaUnique.bind(this)]),
              contesti: new FormControl([]),
              tipiEntitaOrganizzativa: new FormControl([])
            });
          }
        );
      }
    );
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id,
      this.form.value.descr,
      this.form.value.sigla,
      this.form.value.contesti,
      this.form.value.tipiEntitaOrganizzativa
      );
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
