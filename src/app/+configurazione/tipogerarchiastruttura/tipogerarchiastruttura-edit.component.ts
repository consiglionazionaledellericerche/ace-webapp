import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoGerarchiaService} from '../tipogerarchia/tipogerarchia.service';
import {TipoGerarchia} from '../tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaStruttura} from './tipogerarchiastruttura.model';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura.service';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';

@Component({
  selector: 'app-tipogerarchiastruttura-edit',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Header -->
    <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'tipogerarchiastruttura'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [items]="tipiGerarchia"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        [placeholder]="'Seleziona il tipo gerarchia'"
        [allowClear]="true"
        formControlName="tipoGerarchia"
      >
      </app-control-select-model>

      <app-control-select-model
        [items]="tipiEntitaOrganizzativa"
        [placeholder]="'Seleziona il tipo entità organizzativa padre'"
        [allowClear]="true"
        formControlName="padre"
      >
      </app-control-select-model>

      <app-control-select-model
        [items]="tipiEntitaOrganizzativa"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        [placeholder]="'Seleziona il tipo entità organizzativa figlio'"
        [allowClear]="true"
        formControlName="figlio"
      >
      </app-control-select-model>

      <app-control-checkbox formControlName="modifica"
                            [label]="'modifica'"></app-control-checkbox>


      <app-control-text [type]="'number'" formControlName="ordine"></app-control-text>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>

  `
})
export class TipoGerarchiaStrutturaEditComponent extends CommonEditComponent<TipoGerarchiaStruttura> implements OnInit {

  public entity: TipoGerarchiaStruttura;

  public tipiGerarchia: TipoGerarchia[];

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];


  public constructor(protected service: TipoGerarchiaStrutturaService,
                     protected tipoGerarchiaService: TipoGerarchiaService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: TipoGerarchiaStruttura) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: TipoGerarchiaStruttura) {
    this.tipoGerarchiaService.getAll().subscribe(
      (result) => {
        this.tipiGerarchia = result;
        this.tipoEntitaOrganizzativaService.getAll().subscribe(
          (result2) => {
            this.tipiEntitaOrganizzativa = result2;
            this.form = new FormGroup({
              id: new FormControl(id),
              tipoGerarchia: new FormControl(entity.tipoGerarchia, [Validators.required]),
              padre: new FormControl(entity.padre),
              figlio: new FormControl(entity.figlio, [Validators.required]),
              modifica: new FormControl(entity.modifica),
              ordine: new FormControl(entity.ordine)
            });
          }
        );
      }
    );
  }

  public buildCreateForm() {
    this.tipoGerarchiaService.getAll().subscribe(
      (result) => {
        this.tipiGerarchia = result;
        this.tipoEntitaOrganizzativaService.getAll().subscribe(
          (result2) => {
            this.tipiEntitaOrganizzativa = result2;
            this.form = new FormGroup({
              tipoGerarchia: new FormControl(null, [Validators.required]),
              padre: new FormControl(null),
              figlio: new FormControl(null, [Validators.required]),
              modifica: new FormControl(true),
              ordine: new FormControl(0)
            });
          }
        );
      }
    );
  }

  public buildInstance(): TipoGerarchiaStruttura {
    return new TipoGerarchiaStruttura(this.form.value.id,
      this.form.value.tipoGerarchia,
      this.form.value.padre,
      this.form.value.figlio,
      this.form.value.modifica,
      this.form.value.ordine);
  }

}
