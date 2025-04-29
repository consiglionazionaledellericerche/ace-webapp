
import {of as observableOf, Observable} from 'rxjs';

import {catchError, map} from 'rxjs/operators';
import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {GerarchiaService} from './gerarchia.service';
import {Gerarchia} from './gerarchia.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'app-gerarchia-edit',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <!-- Header -->
      <app-edit-header-layout [form]="form" [entity]="entity" [translationPrefix]="'gerarchia'"></app-edit-header-layout>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()">

        <app-control-select-model
          [label]="'Tipo Gerarchia'"
          [items]="tipi"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          formControlName="tipo"
        >
        </app-control-select-model>

        <app-control-select-model
          [label]="'Padre'"
          [path]="entitaOrganizzativaService.getSelect2Mapping()"
          [baseBuilder]="entitaOrganizzativaBuilder"
          [template]="entitaOrganizzativaSelect2"
          formControlName="padre"
          [allowClear]="true"
          [placeholder]="'Nessun padre selezionato'"
          [append]="'info'"
          [ttipAppend]="'Se non si seleziona alcun padre il ramo rappresenterà una radice della gerarchia'"
        >
        </app-control-select-model>

        <app-control-select-model
          [label]="'Figlio'"
          [path]="entitaOrganizzativaService.getSelect2Mapping()"
          [baseBuilder]="entitaOrganizzativaBuilder"
          [template]="entitaOrganizzativaSelect2"
          [placeholder]="'Seleziona figlio'"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          formControlName="figlio"
        >
        </app-control-select-model>

        <app-control-datepicker formControlName="inizioValidita"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"
        ></app-control-datepicker>

        <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

        <app-control-checkbox formControlName="figlioGuida"
                              [label]="'figlioGuida'"></app-control-checkbox>

        <app-button-crud [valid]="form.valid" [queryParams]="{ 'ref': editBackFragment()}"
          [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

      </form>

      <div *ngIf="tree" class="card mt-2">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <p>
            Attualmente questo ramo compone la seguente gerarchia.
          </p>
          <app-ng-tree-view [tree]="tree"
                            [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>

      <div *ngIf="noCurrentTree" class="card">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <p>
            Attualmente questo ramo non compone alcuna gerarchia.
          </p>
        </div>
      </div>

      <div *ngIf="errCurrentTree" class="card">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>
          <p>
            {{errCurrentTree}}
          </p>
        </div>
      </div>
    </div>
  `,
    standalone: false
})
export class GerarchiaEditComponent extends CommonEditComponent<Gerarchia> implements OnInit {

  public dataRif;

  public tipi: TipoGerarchia[];

  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public tree: TreeView;
  public noCurrentTree = false;
  public errCurrentTree;

  public back;

  public constructor(protected service: GerarchiaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected tipoService: TipoGerarchiaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Gerarchia) {
    this.entity = entity;
  }

  public isLoaded() {
    return (this.form && this.isCreate()) || (this.tree && super.isLoaded() || (this.noCurrentTree && super.isLoaded()) || (this.errCurrentTree && super.isLoaded()));
  }

  public completeEntityFetch(): Observable<any> {
    if (this.entity) {
      return this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entity.figlio, new Date(), this.entity.tipo)
        .pipe(
          map(tree => {
            if (tree.getNodes()) {
              this.tree = tree;
              this.tree.onExpandTree();
            } else {
              this.noCurrentTree = true;
            }
            return;
          }),
          catchError( (httpError: HttpErrorResponse) => {
            this.errCurrentTree = httpError.error.message;
            return observableOf(null);
          })
      );
    }
    return observableOf(null);
  }

  public buildUpdateForm(id: number, entity: Gerarchia) {
      this.tipoService.forSelect().subscribe( (result2) => {
        this.tipi = result2;
        this.form = new FormGroup({
          id: new FormControl(id),
          figlioGuida: new FormControl(entity.figlioGuida),
          tipo: new FormControl(entity.tipo, [Validators.required]),
          padre: new FormControl(entity.padre),
          figlio: new FormControl(entity.figlio, [Validators.required]),
          inizioValidita: new FormControl(entity.getInizio(),  [Validators.required]),
          fineValidita: new FormControl(entity.getFine()),
        });
      });
  }

  public buildCreateForm() {
      this.tipoService.forSelect().subscribe( (result2) => {
        this.tipi = result2;
        this.form = new FormGroup({
          id: new FormControl(''),
          figlioGuida: new FormControl(false),
          tipo: new FormControl(this.tipi[0], [Validators.required]),
          padre: new FormControl(null),
          figlio: new FormControl(null),
          inizioValidita: new FormControl(null, [Validators.required]),
          fineValidita: new FormControl(null)
        });
      });
  }

  public buildInstance(): Gerarchia {
    return new Gerarchia(this.form.value.id,
      this.form.value.figlioGuida,
      this.form.value.padre,
      this.form.value.figlio,
      this.form.value.tipo,
      this.form.value.inizioValidita,
      this.form.value.fineValidita
    );
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = params['back'];
  }

  public editBackRoute() {
    return GerarchiaTreeComponent.handleBackRoute(this.back);
  }

  public editBackFragment() {
    if (this.entity) {
      return GerarchiaTreeComponent.handleBackFragment(this.back, this.entity.figlio);
    }
  }

}
