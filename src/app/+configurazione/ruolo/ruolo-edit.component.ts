
import {of as observableOf, timer as observableTimer, Observable} from 'rxjs';

import {map, switchMap} from 'rxjs/operators';
import {Component, Injector, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {RuoloService} from './ruolo.service';
import {Ruolo} from './ruolo.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {Contesto} from '../contesto/contesto.model';
import {ContestoService} from '../contesto/contesto.service';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {UniqueFieldValidator} from '../../common/validation/uniquefield-validator.model';
import {Select2Template} from '../../common/template/select2-template';

@Component({
  selector: 'app-ruolo-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'ruolo'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-text formControlName="descr" [focus]="true"></app-control-text>

      <app-control-text formControlName="sigla"></app-control-text>

      <app-control-select-model
          [items]="ruoliPadre"
          [template]="ruoloTemplate"
          formControlName="ruoloPadre"
          [allowClear]="true"
          [placeholder]="'Specifica ruolo padre'"
      ></app-control-select-model>

      <app-control-select-model
          [multiple]="true"
          [template]="contestoTemplate"
          [label]="'Appartenenza ai Contesti'"
          [placeholder]="'Associa i contesti al quale appartiene il ruolo'"
          [allowClear]="true"
          [items]="contesti"
          formControlName="contesti"
      >
      </app-control-select-model>

      <div *ngIf="pImpostaContestiManager">
        <app-control-select-model
          [multiple]="true"
          [template]="contestoTemplate"
          [label]="'Gestore dei Contesti'"
          [placeholder]="'Associa i contesti di cui è gestore il ruolo'"
          [allowClear]="true"
          [items]="contestiGestore"
          formControlName="contestiGestore"
        >
        </app-control-select-model>

        <app-control-select-model
          [multiple]="true"
          [template]="contestoTemplate"
          [label]="'Manager dei Contesti'"
          [placeholder]="'Associa i contesti di cui è manager il ruolo'"
          [allowClear]="true"
          [items]="contestiManager"
          formControlName="contestiManager"
        >
        </app-control-select-model>
      </div>

      <app-control-select-model
          [multiple]="true"
          [label]="'Tipi entita organizzativa'"
          [placeholder]="'Associa tipi entita organizzativa'"
          [allowClear]="true"
          [items]="tipiEntitaOrganizzativa"
          formControlName="tipiEntitaOrganizzativa"
      >
      </app-control-select-model>

      <app-control-checkbox formControlName="assegnabileGlobalmente"
                            [label]="'assegnabileGlobalmente'"></app-control-checkbox>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class RuoloEditComponent extends CommonEditComponent<Ruolo> implements OnInit {

  public entity: Ruolo;

  public contestoTemplate = Select2Template.contesto;

  public ruoloTemplate = Select2Template.ruolo;

  public contesti: Contesto[];

  public contestiGestore: Contesto[];

  public contestiManager: Contesto[];

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public ruoliPadre: Ruolo[];

  public padre: Ruolo;

  pImpostaContestiManager: boolean;

  public constructor(protected service: RuoloService,
                     protected contestoService: ContestoService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute,
                     private injector: Injector) {
    super(service, router, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Ruolo) {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingSigla');

    this.form = new FormGroup({
      id: new FormControl(id),
      descr: new FormControl(entity.descr, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(entity.sigla, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      assegnabileGlobalmente: new FormControl(entity.assegnabileGlobalmente),
      ruoloPadre: new FormControl(this.padre),
      contesti: new FormControl(entity.contesti),
      contestiGestore: new FormControl(entity.contestiGestore),
      contestiManager: new FormControl(entity.contestiManager),
      tipiEntitaOrganizzativa: new FormControl(entity.tipiEntitaOrganizzativa)
    });
  }

  public buildCreateForm() {

    const descrUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingDescr');
    const siglaUnique = new UniqueFieldValidator(this.injector, this.entity, RuoloService, 'existingSigla');

    this.form = new FormGroup({
      descr: new FormControl(null, [Validators.required], [descrUnique.validator.bind(descrUnique)]),
      sigla: new FormControl(null, [Validators.required], [siglaUnique.validator.bind(siglaUnique)]),
      assegnabileGlobalmente: new FormControl(false),
      ruoloPadre: new FormControl(null),
      contesti: new FormControl([]),
      contestiGestore: new FormControl([]),
      contestiManager: new FormControl([]),
      tipiEntitaOrganizzativa: new FormControl([])
    });
  }

  public buildInstance(): Ruolo {
    return new Ruolo(this.form.value.id,
        this.form.value.descr,
        this.form.value.sigla,
        this.form.value.ruoloPadre ? this.form.value.ruoloPadre.getId() : null,
        this.form.value.assegnabileGlobalmente,
        null,
        this.form.value.contesti,
        this.form.value.contestiGestore,
        this.form.value.contestiManager,
        this.form.value.tipiEntitaOrganizzativa
    );
  }

  public beforeFormCreation(): Observable<any> {
    return this.service.pCheckSuperUtente().pipe(switchMap((val)=>{
      this.pImpostaContestiManager = val;

      return this.contestoService.getContestiGestiti().pipe(switchMap(
        (contesti) => {
          this.contesti = contesti;
          this.contestiGestore = contesti;
          this.contestiManager = contesti;
          return this.tipoEntitaOrganizzativaService.getAll().pipe(switchMap(
              (tipiEntitaOrganizzativa) => {
                this.tipiEntitaOrganizzativa = tipiEntitaOrganizzativa;
                return this.service.getAll().pipe(switchMap((ruoli) => {
                  this.ruoliPadre = ruoli;
                  if (this.entity && this.entity.padre) {
                    return this.service.getById(this.entity.padre).pipe(map((ruolo) => {
                      this.padre = ruolo;
                    }));
                  }
                  return observableOf(null);
                }));
              }));
        }));
      }));
    }
}
