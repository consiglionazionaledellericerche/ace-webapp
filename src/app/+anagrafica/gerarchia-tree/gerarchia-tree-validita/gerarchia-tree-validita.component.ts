import {Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../../gerarchia/gerarchia.model';
import {GerarchiaService} from '../../gerarchia/gerarchia.service';
import {EntitaLocaleService} from '../../entitalocale/entitalocale.service';
import {JsonBaseBuilder} from '../../../common/builder/json-base-builder';
import {Select2Template} from '../../../common/template/select2-template';
import {PeriodValidator} from '../../../common/validation/period-validator.model';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-routing.module';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaStrutturaService} from '../../../+configurazione/tipogerarchiastruttura/tipogerarchiastruttura.service';
import {GerarchiaTreeWizardService} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.service';
import {GerarchiaTreeWizard} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.model';
import {WizardMode} from '../gerarchia-tree-wizard/wizard-mode.enum';
import {TreeView} from '../tree-view/model/tree-view-default.model';

@Component({
  selector: 'app-gerarchia-tree-validita',
  template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-title [title]="'validita.entitaorganizzativa'"></app-layout-title>

    <alert type="warning">
      <p>
        FUNZIONE DA COMPLETARE.
      </p>
    </alert>

    <alert type="info">
      <div *ngIf="gerarchia">
        <p>
          <strong>Entità organizzativa </strong> {{ gerarchia.figlio.getLabel() }}.
        </p>
        <p>
          <strong>Estensione validità</strong> <i class="fa fa-long-arrow-left"></i>
          <i class="fa fa-calendar"></i> <i class="fa fa-long-arrow-right"></i><br>
          E' possibile <em>estendere</em> la validità di una entità organizzativa, purchè i nuovi
          valori non eccedano le validità dei nodi ascendenti nelle gerarchie in cui l'entità organizzativa è presente.
        </p>
        <p>
          <strong>Riduzione validità</strong> <i class="fa fa-long-arrow-right"></i>
          <i class="fa fa-calendar"></i> <i class="fa fa-long-arrow-left"></i><br>
          E' possibile <em>ridurre</em> la validità di una entità organizzativa, compreso disattivarla impostandone la data di fine validità.<br>
          Tutti i nodi discendenti nelle gerarchie in cui l'entità organizzativa è presente saranno adeguati in modo da rispettare i nuovi vincoli temporali.
        </p>
      </div>
    </alert>

    <!--<app-list-header-layout></app-list-header-layout>-->

    <form *ngIf="form" [formGroup]="form" class="mt-4">

      <app-control-datepicker formControlName="inizioValidita"
                              [label]="'inizioValidita'"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"></app-control-datepicker>

      <app-control-datepicker formControlName="fineValidita"
                              [label]="'fineValidita'"></app-control-datepicker>

      <app-ng-tree-view *ngIf="tree" [tree]="tree" [showHeader]="false" [showAction]="false"></app-ng-tree-view>

      <div class="row class="mt-2>
        <div class="container">
          <button class="btn btn-secondary float-left mt-4 mb-2"
                  (click)="onBack()"> <i class="fa fa-arrow-circle-left"></i> Indietro</button>
          <!--<button class="btn btn-primary float-right mt-4 mb-2" (click)="onSubmit()" [disabled]="!form.valid">-->
            <!--Salva</button>-->
        </div>
      </div>

    </form>


    <br>

  `
})
export class GerarchiaTreeValiditaComponent implements OnInit {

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
          this.gerarchiaTreeService.treeByEntitaOrganizzativa(this.gerarchia.figlio, this.dataRif).subscribe(tree => {
            this.tree = tree;
            this.tree.onExpandTree();
            // const periodValidator = new PeriodValidator(this.gerarchia.getInizio(), this.gerarchia.getFine());
            this.form = new FormGroup({
              id: new FormControl(this.gerarchia.getId()),
              inizioValidita: new FormControl(this.gerarchia.getInizio()),
              fineValidita: new FormControl(this.gerarchia.getFine()), // [Validators.required, periodValidator.validator.bind(periodValidator)]),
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

    this.gerarchia.fineValidita = this.form.value.fineValidita;

    this.gerarchiaService.postEntity('disassocia', this.gerarchia).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, fragment: '' + this.gerarchia.padre.getId() });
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



