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

@Component({
  selector: 'app-gerarchia-tree-entita-organizzativa',
  template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-title [title]="'nuovasede.in.gerarchia.rsu'"></app-layout-title>

    <alert type="info">
      <div *ngIf="gerarchia">
        <p>
          <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="pl-1">{{ gerarchia.tipo.getLabel() }}</em>
        </p>
        <p>
          <strong> <i class="fa fa-cube"></i> Entita Organizzativa Padre</strong> <em class="pl-1">{{ gerarchia.figlio.getLabel() }}</em>
        </p>
        <p>
          <strong> <i class="fa fa-calendar"></i> In Gerarchia </strong>
          <em class="pl-1">dal {{ gerarchia.figlio.getInizio() | date: 'dd/MM/yyyy' }}</em>
        </p>
      </div>
    </alert>

    <form *ngIf="form" [formGroup]="form">

      <app-control-datepicker formControlName="inizioValidita"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"></app-control-datepicker>
      <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

      <app-control-select-model
        [label]="'entitaOrganizzativa'"
        [path]="service.getSelect2Mapping()"
        [pathParamsToAppend]="'tipi=23&tipi=24'"
        [baseBuilder]="entitaOrganizzativaBuilder"
        [template]="entitaOrganizzativaTemplate"
        [placeholder]="'Seleziona sede da associare alla RSU'"
        [appendText]="'*'"
        [ttipAppend]="'required' | translate"
        formControlName="entitaOrganizzativa"
      >
      </app-control-select-model>

      <app-control-checkbox formControlName="figlioguida"
                            [label]="'figlioguida'"></app-control-checkbox>

      <button class="btn btn-primary float-right mt-2 mb-2" (click)="onSubmit()" [disabled]="!form.valid">
        Salva In Gerarchia</button>

    </form>

    <div class="row">
      <div class="container">
        <button class="btn btn-secondary float-left mt-2 mb-2" (click)="onBack()"> <i class="fa fa-arrow-circle-left"></i> Indietro</button>
      </div>
    </div>

  `
})
export class GerarchiaTreeEntitaOrganizzativaComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public form: FormGroup;       // form se si deve creare una nuova entita organizzativa

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];
  public gerarchia: Gerarchia;
  public dataRif: Date;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoGerarchiaStrutturaService: TipoGerarchiaStrutturaService,
                     protected gerarchiaTreeWizardService: GerarchiaTreeWizardService,
                     protected router: Router, protected route: ActivatedRoute) {}

  public ngOnInit() {

    this.route.queryParams.subscribe((queryParams) => {
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();

      const gerarchiaId = queryParams['gerarchiaId'];
      this.gerarchiaService.getById(gerarchiaId).subscribe(
        (entity: Gerarchia) => {
          this.gerarchia = entity;
          const periodValidator = new PeriodValidator(this.gerarchia.getInizio(), this.gerarchia.getFine());
          this.tipoGerarchiaStrutturaService.tipiEntitaOrganizzativa(this.gerarchia.tipo, this.gerarchia,
            this.dataRif, this.gerarchia.fineValidita).subscribe( (result) => {

            this.tipiEntitaOrganizzativa = result;

            this.form = new FormGroup({
              tipo: new FormControl(this.tipiEntitaOrganizzativa[0], [Validators.required]),
              entitaOrganizzativa: new FormControl(null, [Validators.required]),
              figlioguida: new FormControl(false),
              inizioValidita: new FormControl(this.gerarchia.getInizio(), [Validators.required,
                periodValidator.validator.bind(periodValidator)]),
              fineValidita: new FormControl(this.gerarchia.getFine(), [periodValidator.validator.bind(periodValidator)]),
            });
          });
        }
      );

    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE,
        GerarchiaTreeWizardService.RUOTE_ENTITA_ORGANIZZATIVA, true);
  }



// ------------------------------
// Submit
// ------------------------------

  public onSubmit() {

    debugger;

    const entity = new GerarchiaTreeWizard(null);

    entity.mode = WizardMode.SEDE_IN_RSU;

    entity.tipoGerarchia = this.gerarchia.tipo;
    entity.padre = this.gerarchia.figlio;

    entity.figlioguida = this.form.value.figlioguida;

    entity.inizioValidita = this.form.value.inizioValidita;
    entity.fineValidita = this.form.value.fineValidita;

    entity.entitaOrganizzativa = this.form.value.entitaOrganizzativa;

    this.gerarchiaTreeWizardService.save(entity).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, fragment: '' + instance.figlioId });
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



