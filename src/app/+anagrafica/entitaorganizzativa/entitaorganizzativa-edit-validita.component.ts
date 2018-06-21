import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {CommonEditComponent} from '../../common/controller/common-edit.component';
import 'rxjs/add/observable/timer';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaLocaleService} from '../entitalocale/entitalocale.service';
import {Observable} from 'rxjs/Observable';
import {EntitaLocale} from '../entitalocale/entitalocale.model';
import {SpringError} from '../../common/model/spring-error.model';
import {ValidationHelper} from '../../common/validation/validation-helper';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';

@Component({
  selector: 'app-entitaorganizzativa-editvalidita',
  template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-edit-header-layout [form]="form"
                            [entity]="entity"
                            [showAlert]="false"
                            [translationPrefix]="'entitaorganizzativa.validita'"></app-edit-header-layout>

    <div *ngIf="entity">

      <app-show-text [strong]='false' [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

      <app-show-text [strong]='false' [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text *ngIf="entity.idnsip"
                     [strong]='false'[label]="'idnsip'" [value]="entity.idnsip"></app-show-text>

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
            <app-button-crud [valid]="form.valid" [fragment]="editBackFragment()" [noDelete]="true"
                             [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()">
            </app-button-crud>
          </div>
        </div>
      </form>

      <div class="card">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-question-circle" aria-hidden="true"></i> Aiuto</h5>
          <p>
            <strong>Estensione validità</strong><br>
            E' possibile <em>estendere</em> la validità sia iniziale che finale di una entità organizzativa liberamente.
          </p>

          <p>
            <strong>Disattivazione entità / Riduzione validità</strong><br>
            E' possibile <em>disattivare</em> una entità impostandone la data di fine validità oppure <em>ridurne</em>
            la validità sia inziale che finale.<br>

            Questo comporterà degli effetti collaterali sulle gerarchie in cui l'entità organizzativa è attualmente presente.<br>

            <i class="fa fa-arrow-right"></i> <em>Rami diretti</em><br>
            La validità dei rami direttamente coinvolti con l'entità organizzativa saranno disattivati o ridotti
            conseguentemente.<br>
            <i class="fa fa-arrow-down"></i> <em>Rami discendenti</em><br>
            Le validità dei rami discendenti nelle gerarchie in cui l'entità organizzativa è presente
            saranno disattivati o ridotti conseguentemente.<br>
          </p>

          <app-ng-tree-view *ngIf="tree" [tree]="tree" [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>


      <br>
    </div>

  `
})
export class EntitaOrganizzativaEditValiditaComponent extends CommonEditComponent<EntitaOrganizzativa> implements OnInit {

  public dataRif;

  public entity: EntitaOrganizzativa;

  public tree: TreeView;

  public back;


  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public completeEntityFetch(): Observable<any> {
    this.dataRif = new Date();
    if (this.entity) {
      return this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entity, this.dataRif, null).map(tree => {
        this.tree = tree;
        this.tree.onExpandTree();
          return;
      });
    }
    return Observable.of(null);
  }

  public buildUpdateForm(id: number, entity: EntitaOrganizzativa) {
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

  public buildInstance(): EntitaOrganizzativa {
    return this.form.value;
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = params['back'];
  }

  public editBackRoute() {
    if (+this.back === 1) {
      // in caso di back1 sono in /anagrafica/entitaorganizzativa/editvalidita/1 e voglio andare in
      // /anagrafica/gerarchia-tree
      return '../../../gerarchia-tree';
    }
    return null;
  }

  public editBackFragment() {
    if (+this.back === 1) {
      // in caso di back1 voglio ritornare anche il fragment
      return '' + this.entity.getId();
    }
    return null;
  }

}
