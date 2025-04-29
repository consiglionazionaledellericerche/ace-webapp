
import {of as observableOf, Observable} from 'rxjs';

import {map} from 'rxjs/operators';
import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {EntitaLocaleService} from '../entitalocale/entitalocale.service';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {Gerarchia} from './gerarchia.model';
import {GerarchiaService} from './gerarchia.service';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';

@Component({
    selector: 'app-gerarchia-editvalidita',
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-edit-header-layout [form]="form"
                              [entity]="entity"
                              [showAlert]="false"
                              [translationPrefix]="'gerarchia.validita'"></app-edit-header-layout>

      <app-show-text [strong]='false' [label]="'inizioValidita'"
                     [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [strong]='false' [label]="'fineValidita'"
                     [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <form *ngIf="form" [formGroup]="form" class="mt-4" (ngSubmit)="onSubmit()">

        <app-control-datepicker formControlName="inizioValidita"
                                [label]="'nuovoInizioValidita'"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"></app-control-datepicker>

        <app-control-datepicker formControlName="fineValidita"
                                [label]="'nuovaFineValidita'"></app-control-datepicker>

        <div class="row class="mt-2>
          <div class="container">
            <app-button-crud [valid]="form.valid" [queryParams]="{ 'ref': editBackFragment()}" [noDelete]="true"
                             [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()">
            </app-button-crud>
          </div>
        </div>
      </form>

      <div *ngIf="tree" class="card">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-question-circle" aria-hidden="true"></i> Aiuto</h5>

          <p>
            <strong>Disattivazione ramo / Riduzione validità</strong><br>
            E' possibile <em>disattivare</em> un ramo in gerarchia impostandone la data di fine validità oppure <em>ridurne</em>
            la validità sia inziale che finale.<br>

            <i class="fa fa-arrow-down"></i> <em>Rami discendenti</em><br>
            Le validità dei rami discendenti saranno disattivati o ridotti conseguentemente.<br>
          </p>

          <app-ng-tree-view [tree]="tree"
                                [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>


      <br>
    </div>

  `,
    standalone: false
})
export class GerarchiaEditValiditaComponent extends CommonEditComponent<Gerarchia> implements OnInit {

  public dataRif;

  public entity: Gerarchia;

  public tree: TreeView;

  public back;


  public constructor(protected service: GerarchiaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Gerarchia) {
    this.entity = entity;
  }

  public completeEntityFetch(): Observable<any> {
    this.dataRif = new Date();
    if (this.entity) {
      return this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entity.figlio, this.dataRif, this.entity.tipo).pipe(map(tree => {
        this.tree = tree;
        this.tree.onExpandTree();
          return;
      }));
    }
    return observableOf(null);
  }

  public isLoaded() {
    return this.tree && super.isLoaded();
  }

  public buildUpdateForm(id: number, entity: Gerarchia) {
    this.form = new FormGroup({
      id: new FormControl(this.entity.getId()),
      inizioValidita: new FormControl(this.entity.getInizio()),
      fineValidita: new FormControl(this.entity.getFine()),
      // [Validators.required, periodValidator.validator.bind(periodValidator)]),
      dataRif: new FormControl(this.dataRif)
    });
  }

  public buildCreateForm() {}

  /**
   * Utile quando voglio chiamare un metodo particolare per effettuare save.
   * @returns {Observable<any>}
   */
  public saveCall(entity): Observable<any> {
    return this.service.postEntity('modificavalidita', entity);
  }

  public buildInstance(): Gerarchia {
    return this.form.value;
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = params['back'];
  }

  public editBackRoute() {
    return GerarchiaTreeComponent.handleBackRoute(this.back);
  }

  public editBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entity.figlio);
  }

}
