import {Component, OnInit, ViewChild, AfterViewChecked} from '@angular/core';
import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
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
import {TipoEntitaOrganizzativaService} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {EntitaOrganizzativa} from '../../entitaorganizzativa/entitaorganizzativa.model';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../../+configurazione/tipogerarchia/tipogerarchia.service';
import {EntitaOrganizzativaEditComponent} from '../../entitaorganizzativa/entitaorganizzativa-edit.component';
import {FormTemplateDatepickerComponent} from '../../../shared/tags/forms/form-template-datepicker.component';
import {Helpers} from '../../../common/helpers/helpers';
import {SpringError} from '../../../common/model/spring-error.model';
import {ValidationHelper} from '../../../common/validation/validation-helper';

@Component({
    selector: 'app-gerarchia-tree-copia-associa',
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
        <div class="alert alert-primary w-100 h3"><strong>Entità da copiare</strong></div>
        <app-control-select-model
          [label]="'entitaOrganizzativa'"
          [path]="service.getSelect2Mapping()"
          [pathParams]="select2Obj"
          [baseBuilder]="entitaOrganizzativaBuilder"
          [template]="entitaOrganizzativaTemplate"
          [placeholder]="'Seleziona entita organizzativa'"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"
          formControlName="entitaOrganizzativa"></app-control-select-model>
        <app-control-checkbox formControlName="chiudiEntitaCopiata" [label]="'chiudiEntitaCopiata'"></app-control-checkbox>
        <app-control-datepicker [hidden]="!form.value.chiudiEntitaCopiata" [label]="'fineValidita'" formControlName="fineValidita"
          [appendText]="'*'"
          [ttipAppend]="'required' | translate"></app-control-datepicker>
        <div [hidden]="!form.value.entitaOrganizzativa" class="p-1">
          <div class="alert alert-primary w-100 h3"><strong>Entità da creare</strong></div>
          <div class="wr-label"><strong>Validità</strong></div>
          <app-control-datepicker #inizioValiditaComponent [label]="'inizioValidita'" formControlName="inizioValidita"
                                  [appendText]="'*'"
                                  [ttipAppend]="'required' | translate"></app-control-datepicker>
      
          <app-entitaorganizzativa-edit #entitaOrganizzativaEdit [fromCopia]="true"></app-entitaorganizzativa-edit>
        </div>
        <button class="btn btn-primary float-end mt-2 mb-2" (click)="onSubmit()" [disabled]="!isFormValid()">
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
export class GerarchiaTreeCopiaAssociaComponent implements OnInit, AfterViewChecked {

  public breadcrumbs: Breadcrumbs;

  public entitaOrganizzativaTemplate = Select2Template.entitaOrganizzativa;
  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;

  public form: FormGroup;

  public select2Obj = {}

  public dataRif: Date;

  public tipo: TipoGerarchia;
  public figlio: EntitaOrganizzativa;
  @ViewChild('entitaOrganizzativaEdit', {static: true}) entitaOrganizzativaEdit: EntitaOrganizzativaEditComponent;
  @ViewChild('inizioValiditaComponent', {static: true}) inizioValiditaComponent: FormTemplateDatepickerComponent;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected tipoGerarchiaService: TipoGerarchiaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected gerarchiaTreeWizardService: GerarchiaTreeWizardService,
                     protected router: Router, protected route: ActivatedRoute) {}

  public ngAfterViewChecked() {
    if (this.inizioValiditaComponent) {
      const that = this;
      that.inizioValiditaComponent.registerOnChange(function(value: Date) {
        if (value) {
          that.form.patchValue({'fineValidita': Helpers.addDays(value, - 1)});
        }
      });
    }
  }

  public isFormValid() : boolean {
    return this.form.valid && (this.entitaOrganizzativaEdit && this.entitaOrganizzativaEdit.form.valid);
  }

  public ngOnInit() {
    this.route.queryParams.subscribe((queryParams) => {
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      const gerarchiaId = queryParams['gerarchiaId'];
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
                chiudiEntitaCopiata: new FormControl(false),
                inizioValidita: new FormControl(new Date(), [Validators.required]),
                fineValidita: new FormControl(Helpers.addDays(new Date(), - 1), [Validators.required])
              });
              this.form.valueChanges.subscribe((val) => {
                if (val.entitaOrganizzativa && 
                  (this.entitaOrganizzativaEdit.entity === undefined || 
                    val.entitaOrganizzativa.id !== this.entitaOrganizzativaEdit.entity.getId())) {
                  this.entitaOrganizzativaEdit.entity = new EntitaOrganizzativa(
                    val.entitaOrganizzativa.id,
                    this.figlio.denominazione,
                    this.figlio.denominazioneBreve,
                    this.figlio.sigla,
                    undefined,
                    val.entitaOrganizzativa.cdsuo,
                    undefined,
                    undefined,
                    val.entitaOrganizzativa.carattere,
                    val.entitaOrganizzativa.tipo,
                    val.entitaOrganizzativa.indirizzoPrincipale,
                    val.entitaOrganizzativa.entitaLocaleId,
                    val.entitaOrganizzativa.email,
                    val.entitaOrganizzativa.pec,
                    val.entitaOrganizzativa.sitoweb,
                    val.entitaOrganizzativa.telefono,
                    val.entitaOrganizzativa.telefono2,
                    val.entitaOrganizzativa.telefono3,
                    val.entitaOrganizzativa.fax,
                    false
                  );
                  this.entitaOrganizzativaEdit.completeEntityFetch().subscribe( () => {
                    this.entitaOrganizzativaEdit.beforeFormCreation().subscribe(() => {
                      this.entitaOrganizzativaEdit.initAttributi().subscribe(() => {
                        this.entitaOrganizzativaEdit.buildUpdateForm(
                          this.entitaOrganizzativaEdit.entity.getId(), 
                          this.entitaOrganizzativaEdit.entity
                        );
                      });
                    });
                  });
                }
              });
            });
          }
        );
      }
    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE,
        GerarchiaTreeWizardService.RUOTE_COPIA_ASSOCIA, true);
  }


  // ------------------------------
  // Submit
  // ------------------------------

  public onSubmit() {
    let entitaDaCreare = this.entitaOrganizzativaEdit.buildInstance();
    entitaDaCreare.inizioValidita = this.form.value.inizioValidita;
    this.service.postEntity('copiaassocia',
      {
        entitaDaModificare : {
          id : entitaDaCreare.getId(),
          chiudi : this.form.value.chiudiEntitaCopiata,
          dataChiusura : this.form.value.fineValidita,
          dataRif: this.dataRif
        },
        associaInGerarchiaPadreId : this.figlio.getId(),
        associaInGerarchiaTipo : this.tipo.getId(),
        entitaDaCreare : Helpers.objToJsonObj(entitaDaCreare)
      }
    ).subscribe((saveValue) => {
      this.onBack();
    },
    // error
    (springError: SpringError) => {
      ValidationHelper.formAddErrors(this.form, springError);
    });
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
