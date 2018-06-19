import {Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup } from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {EntitaLocaleService} from '../../entitalocale/entitalocale.service';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-routing.module';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {GerarchiaTreeWizardService} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.service';
import {TreeView} from '../tree-view/model/tree-view-default.model';
import {EntitaOrganizzativa} from '../../entitaorganizzativa/entitaorganizzativa.model';

@Component({
  selector: 'app-gerarchia-tree-validita',
  template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-title [title]="'validita.entitaorganizzativa'"></app-layout-title>

    <div *ngIf="entitaOrganizzativa">

    <alert type="success">
          <strong>Estensione validità</strong><br>
          E' possibile <em>estendere</em> la validità sia iniziale che finale di una entità organizzativa liberamente.
    </alert>

      <alert type="warning">
        <i class="fa fa-warning"></i> <strong>Disattivazione entità / Riduzione validità</strong><br>
        E' possibile disattivare una entità impostandone la data di fine validità oppure <em>ridurne</em>
        la validità sia inziale che finale.<br>
        <i class="fa fa-arrow-right"></i> <em>Rami diretti</em><br>
        La validità dei rami direttamente coinvolti con l'entità organizzativa saranno disattivati o ridotti
        conseguentemente.<br>
        <i class="fa fa-arrow-down"></i> <em>Rami discendenti</em><br>
        Le validità dei rami discendenti nelle gerarchie in cui l'entità organizzativa è presente
        saranno disattivati o ridotti conseguentemente.<br>
      </alert>

      <app-show-text [strong]='false' [label]="'denominazione'" [value]="entitaOrganizzativa.denominazione"></app-show-text>

      <app-show-text [strong]='false' [label]="'sigla'" [value]="entitaOrganizzativa.sigla"></app-show-text>

      <app-show-text *ngIf="entitaOrganizzativa.idnsip"
                     [strong]='false'[label]="'idnsip'" [value]="entitaOrganizzativa.idnsip"></app-show-text>

    <form *ngIf="form" [formGroup]="form" class="mt-4">

      <app-control-datepicker formControlName="inizioValidita"
                              [label]="'nuovoInizioValidita'"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"></app-control-datepicker>

      <app-control-datepicker formControlName="fineValidita"
                              [label]="'nuovaFineValidita'"></app-control-datepicker>

      <app-ng-tree-view *ngIf="tree" [tree]="tree" [showHeader]="false" [showAction]="false"></app-ng-tree-view>

      <div class="row class="mt-2>
        <div class="container">
          <button class="btn btn-secondary float-left mt-4 mb-2"
                  (click)="onBack()"> <i class="fa fa-arrow-circle-left"></i> Indietro</button>
          <button class="btn btn-primary float-right mt-4 mb-2" (click)="onSubmit()" [disabled]="!form.valid">
            Salva</button>
        </div>
      </div>

    </form>


    <br>
    </div>

  `
})
export class GerarchiaTreeValiditaComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public form: FormGroup;       // form se si deve creare una nuova entita organizzativa

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public entitaOrganizzativa: EntitaOrganizzativa;

  public dataRif: Date;

  tree: TreeView;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {
    this.route.queryParams.subscribe((queryParams) => {
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      const entitaOrganizzativaId = queryParams['entitaOrganizzativaId'];
      this.entitaOrganizzativaService.getById(entitaOrganizzativaId).subscribe(
        (entity: EntitaOrganizzativa) => {
          this.entitaOrganizzativa = entity;
          this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.entitaOrganizzativa, this.dataRif).subscribe(tree => {
            this.tree = tree;
            this.tree.onExpandTree();
            // const periodValidator = new PeriodValidator(this.gerarchia.getInizio(), this.gerarchia.getFine());
            this.form = new FormGroup({
              entitaOrganizzativa: new FormControl(this.entitaOrganizzativa.getId()),
              inizioValidita: new FormControl(this.entitaOrganizzativa.getInizio()),
              fineValidita: new FormControl(this.entitaOrganizzativa.getFine()),
                // [Validators.required, periodValidator.validator.bind(periodValidator)]),
              dataRif: new FormControl(this.dataRif)
            });
          });
        }
      );
    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE,
        'disassociazione', true);
  }

  // ------------------------------
  // Submit
  // ------------------------------

  public onSubmit() {

    this.entitaOrganizzativaService.postEntity('modificavalidita', this.form.value).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, fragment: '' + this.entitaOrganizzativa.getId() });
      }
    );
  }

  public onBack() {
    return this.router.navigate(['../'],
      { relativeTo: this.route });
  }


  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

}



