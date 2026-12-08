import {Component, OnInit} from '@angular/core';


import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../../gerarchia/gerarchia.model';
import {GerarchiaService} from '../../gerarchia/gerarchia.service';
import {EntitaLocaleService} from '../../entitalocale/entitalocale.service';
import {PeriodValidator} from '../../../common/validation/period-validator.model';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-modules';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {GerarchiaTreeWizardService} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.service';
import {TreeView} from '../tree-view/model/tree-view-default.model';

@Component({
    selector: 'app-gerarchia-tree-disassociazione',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="form"></app-layout-wait>
    <div *ngIf="form">
      <app-layout-title [title]="'disassociazione.ramo.in.gerarchia'"></app-layout-title>

      <alert type="info">
        <div *ngIf="gerarchia">
          <p>
            <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="ps-1">{{ gerarchia.tipo.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-cube"></i> Entita Organizzativa da disassociare</strong>
            <em class="ps-1">{{ gerarchia.figlio.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-calendar"></i> In Gerarchia </strong>
            <em class="ps-1">dal {{ gerarchia.figlio.getInizio() | date: 'dd/MM/yyyy' }}</em>
          </p>
        </div>
      </alert>

      <!--<app-list-header-layout></app-list-header-layout>-->

      <form *ngIf="form" [formGroup]="form" class="mt-4">

        <app-control-datepicker formControlName="fineValidita"
                                [label]="'dataDisassociazione'"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"></app-control-datepicker>

        <div class="row class="mt-2>
          <div class="container">
            <button class="btn btn-outline-secondary float-start mt-4 mb-2"
                    (click)="onBack()"> <i class="fa fa-arrow-circle-left"></i> Indietro</button>
            <button class="btn btn-danger float-end mt-4 mb-2" (click)="onSubmit()" [disabled]="!form.valid">
              Disassocia</button>
          </div>
        </div>

      </form>

      <div class="card mt-2">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-question-circle" aria-hidden="true"></i> Aiuto</h5>

          <p>
            <strong>Disassociazione</strong><br>
            E' possibile <em>disassociare</em> una entità dalla gerarchia impostandone la data di disassociazione.<br>

            <i class="fa fa-arrow-down"></i> <em>Rami discendenti</em><br>
            La disassociazione alla data riportata si propagherà su tutti i rami discendenti.<br>
          </p>

          <app-ng-tree-view *ngIf="tree" [tree]="tree" [showHeader]="false" [showAction]="false"></app-ng-tree-view>
        </div>
      </div>

    </div>


    <br>

  `,
    standalone: false
})
export class GerarchiaTreeDisassociazioneComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public form: FormGroup;       // form se si deve creare una nuova entita organizzativa

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];
  public gerarchia: Gerarchia;
  public dataRif: Date;

  tree: TreeView;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {
    this.route.queryParams.subscribe((queryParams) => {
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      const gerarchiaId = queryParams['gerarchiaId'];
      this.gerarchiaService.getById(gerarchiaId).subscribe(
        (entity: Gerarchia) => {
          this.gerarchia = entity;
          this.gerarchiaTreeService
            .getTree(this.gerarchia.tipo.getId(),
              this.gerarchia,
              this.dataRif, true, null, null).subscribe(tree => {
            this.tree = tree;
            this.tree.onExpandTree();
            const periodValidator = new PeriodValidator(this.gerarchia.getInizio(), this.gerarchia.getFine());
            this.form = new FormGroup({
              id: new FormControl(this.gerarchia.getId()),
              inizioValidita: new FormControl(this.gerarchia.getInizio()),
              fineValidita: new FormControl(this.gerarchia.getFine(),
                [Validators.required, periodValidator.validator.bind(periodValidator)]),
            });
          });
        }
      );
    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE,
        'disassociazione.ramo.in.gerarchia', true);
  }

  // ------------------------------
  // Submit
  // ------------------------------

  public onSubmit() {

    this.gerarchia.fineValidita = this.form.value.fineValidita;

    this.gerarchiaService.postEntity('disassocia', this.gerarchia).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, queryParams: this.getQueryParams() });
      }
    );
  }

  public onBack() {
    return this.router.navigate(['../'],
      { relativeTo: this.route, queryParams: this.getQueryParams() });
  }


  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public getQueryParams() {
    return {'ref': '' + this.gerarchia.figlio.getId() };
  }

}



