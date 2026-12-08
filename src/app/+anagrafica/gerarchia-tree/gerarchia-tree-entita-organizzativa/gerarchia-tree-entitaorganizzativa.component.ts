import {Component, OnInit} from '@angular/core';


import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {Gerarchia} from '../../gerarchia/gerarchia.model';
import {GerarchiaService} from '../../gerarchia/gerarchia.service';
import {EntitaLocaleService} from '../../entitalocale/entitalocale.service';
import {JsonBaseBuilder} from '../../../common/builder/json-base-builder';
import {Select2Template} from '../../../common/template/select2-template';
import {PeriodValidator} from '../../../common/validation/period-validator.model';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-modules';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {GerarchiaTreeWizardService} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.service';
import {GerarchiaTreeWizard} from '../gerarchia-tree-wizard/gerarchia-tree-wizard.model';
import {WizardMode} from '../gerarchia-tree-wizard/wizard-mode.enum';
import {TipoEntitaOrganizzativaService} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {EntitaOrganizzativa} from '../../entitaorganizzativa/entitaorganizzativa.model';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../../+configurazione/tipogerarchia/tipogerarchia.service';

@Component({
    selector: 'app-gerarchia-tree-entita-organizzativa',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="form"></app-layout-wait>
    <div *ngIf="form">

      <app-layout-title [title]="'associazione.entita.in.gerarchia'"></app-layout-title>

      <alert type="info">
        <div *ngIf="associaARamo()">
          <p>
            <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="ps-1">{{ tipo.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-cube"></i> Entita Organizzativa Padre</strong> <em class="ps-1">{{ figlio.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-calendar"></i> In Gerarchia </strong>
            <em class="ps-1">dal {{ figlio.getInizio() | date: 'dd/MM/yyyy' }}</em>
          </p>
        </div>

        <div *ngIf="associaRadice()">
          <p>
            <strong>Nuovo elemento radice</strong>
          </p>
          <p>
            <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="ps-1">{{ tipo.getLabel() }}</em>
          </p>
        </div>

      </alert>

      <form [formGroup]="form">

        <app-control-select-model
          [label]="'entitaOrganizzativa'"
          [path]="service.getSelect2Mapping()"
          [pathParams]="select2Obj"
          [baseBuilder]="entitaOrganizzativaBuilder"
          [template]="entitaOrganizzativaTemplate"
          [placeholder]="'Seleziona entita organizzativa'"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          formControlName="entitaOrganizzativa"
        >
        </app-control-select-model>

        <app-control-datepicker formControlName="inizioValidita"
                                [label]="'Inizio Associazione'"
                                [appendText]="'*'"
                                [ttipAppend]="'required' | translate"></app-control-datepicker>

        <app-control-datepicker formControlName="fineValidita"
                                [label]="'Fine Associazione'"></app-control-datepicker>

        <app-control-checkbox formControlName="figlioGuida"
                              [label]="'figlioGuida'"></app-control-checkbox>

        <button class="btn btn-primary float-end mt-2 mb-2" (click)="onSubmit()" [disabled]="!form.valid">
          Salva In Gerarchia</button>

      </form>

      <div class="row">
        <div class="container">
          <button class="btn btn-outline-secondary float-start mt-2 mb-2" (click)="onBack()">
            <i class="fa fa-arrow-circle-left"></i> Indietro</button>
        </div>
      </div>

    </div>

  `,
    standalone: false
})
export class GerarchiaTreeEntitaOrganizzativaComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public form: FormGroup;

  public select2Obj = {}

  public dataRif: Date;

  public tipo: TipoGerarchia;
  public figlio: EntitaOrganizzativa;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoGerarchiaService: TipoGerarchiaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected gerarchiaTreeWizardService: GerarchiaTreeWizardService,
                     protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {

    this.route.queryParams.subscribe((queryParams) => {
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();

      const gerarchiaId = queryParams['gerarchiaId'];
      const tipoGerarchiaId = queryParams['tipoGerarchiaId'];

      // caso di associazione a ramo esistente
      if (gerarchiaId) {
        this.gerarchiaService.getById(gerarchiaId).subscribe(
          (gerarchia: Gerarchia) => {
            this.tipo = gerarchia.tipo;
            this.figlio = gerarchia.figlio;
            const periodValidator = new PeriodValidator(gerarchia.getInizio(), gerarchia.getFine());
            this.tipoEntitaOrganizzativaService.forChild(gerarchia, null,
              this.dataRif, gerarchia.fineValidita).subscribe( (result) => {
              this.select2Obj = {
                'tipi' : result,
                'data' : this.dataRif
              };
              this.form = new FormGroup({
                entitaOrganizzativa: new FormControl(null, [Validators.required]),
                figlioGuida: new FormControl(false),
                inizioValidita: new FormControl(gerarchia.getInizio(), [Validators.required,
                  periodValidator.validator.bind(periodValidator)]),
                fineValidita: new FormControl(gerarchia.getFine(), [periodValidator.validator.bind(periodValidator)]),
              });
            });
          }
        );

      // caso di associazione a radice della gerarchia
      } else if (tipoGerarchiaId) {
        this.tipoGerarchiaService.getById(tipoGerarchiaId).subscribe(
          (tipoGerarchia: TipoGerarchia) => {
            this.tipo = tipoGerarchia;
            this.tipoEntitaOrganizzativaService.forChild(null, tipoGerarchia,
              this.dataRif, null).subscribe( (result) => {
              this.select2Obj = {
                'tipi' : result,
                'data' : this.dataRif
              };
              this.form = new FormGroup({
                entitaOrganizzativa: new FormControl(null, [Validators.required]),
                figlioGuida: new FormControl(false),
                inizioValidita: new FormControl(null, [Validators.required]),
                fineValidita: new FormControl(null)
              });
            });
          });
      }


    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE,
        GerarchiaTreeWizardService.BREADCRUMBS_LABEL, true);
  }



  // ------------------------------
  // Submit
  // ------------------------------

  public onSubmit() {

    const entity = new GerarchiaTreeWizard(null);

    entity.mode = WizardMode.ENTITA_ESISTENTE_IN_GERARCHIA;

    entity.tipoGerarchia = this.tipo;
    entity.padre = this.figlio;

    entity.figlioGuida = this.form.value.figlioGuida;

    entity.inizioValidita = this.form.value.inizioValidita;
    entity.fineValidita = this.form.value.fineValidita;

    entity.entitaOrganizzativa = this.form.value.entitaOrganizzativa;

    this.gerarchiaTreeWizardService.save(entity).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, queryParams: this.getQueryParams(entity.entitaOrganizzativa)});
      }
    );
  }

  public onBack() {
    return this.router.navigate(['../'],
      { relativeTo: this.route, queryParams: this.getQueryParams(this.figlio ? this.figlio.getId() : null) } );
  }

  // ------------------------------
  // Utils.
  // ------------------------------

  public associaRadice() {
    return !this.figlio && this.tipo;
  }

  public associaARamo() {
    return this.figlio && this.tipo;
  }

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public getQueryParams(id) {
    return {'ref': '' + id };
  }

}



