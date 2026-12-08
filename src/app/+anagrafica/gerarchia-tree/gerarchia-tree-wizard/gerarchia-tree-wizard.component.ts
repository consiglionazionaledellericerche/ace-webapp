import {ChangeDetectorRef, Component, Injector, OnInit} from '@angular/core';
import {telefonoValidator} from '../../../common/validation/telefono.validator';


import {EntitaOrganizzativaService} from '../../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Wizard} from '../../../common/model/wizard.model';
import {WizardItem} from '../../../common/model/wizard-item.model';
import {Gerarchia} from '../../gerarchia/gerarchia.model';
import {GerarchiaService} from '../../gerarchia/gerarchia.service';
import {EntitaLocaleService} from '../../entitalocale/entitalocale.service';
import {JsonBaseBuilder} from '../../../common/builder/json-base-builder';
import {Select2Template} from '../../../common/template/select2-template';
import {EntitaLocale} from '../../entitalocale/entitalocale.model';
import {PeriodValidator} from '../../../common/validation/period-validator.model';
import {GerarchiaTreeWizard} from './gerarchia-tree-wizard.model';
import {GerarchiaTreeWizardService} from './gerarchia-tree-wizard.service';
import {WizardMode} from './wizard-mode.enum';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-modules';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../../+configurazione/tipogerarchia/tipogerarchia.service';
import {TipoEntitaOrganizzativaService} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {Carattere} from '../../entitaorganizzativa/carattere.enum';
import {UniqueFieldValidator} from '../../../common/validation/uniquefield-validator.model';

@Component({
    selector: 'app-gerarchia-tree-wizard',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isFormInitialized()"></app-layout-wait>
    <div *ngIf="isFormInitialized()">
      <app-layout-title [title]="getTitle()"></app-layout-title>

      <alert type="info">
        <div *ngIf="gerarchia">
          <p>
            <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="ps-1">{{ gerarchia.tipo.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-cube"></i> Entita Organizzativa Padre</strong> <em class="ps-1">{{ gerarchia.figlio.getLabel() }}</em>
          </p>
          <p>
            <strong> <i class="fa fa-calendar"></i> In Gerarchia </strong>
            <em class="ps-1">dal {{ gerarchia.figlio.getInizio() | date: 'dd/MM/yyyy' }}</em>
          </p>
        </div>

        <div *ngIf="tipoGerarchia">
          <p>
            <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="ps-1">{{ tipoGerarchia.getLabel() }}</em>
          </p>
          <p>
            Difinisci un nuovo nodo radice nella gerarchia.
          </p>
        </div>

      </alert>



      <div *ngIf="isFormInitialized()">

          <div class="wr-label"><strong>Validità</strong></div>

          <form [formGroup]="formCalendar">
                <app-control-datepicker formControlName="inizioValidita"
                                        [appendText]="'*'"
                                        [ttipAppend]="'required' | translate"></app-control-datepicker>
                <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>
          </form>

          <form [formGroup]="formEntitaOrganizzativa">

            <div *ngIf="mode !== modes.ISTITUTO_SEDE_PRINCIPALE">
                <div class="wr-label"><strong>Dati Entità Organizzativa</strong></div>
            </div>


            <div *ngIf="mode === modes.ISTITUTO_SEDE_PRINCIPALE">
                <div class="wr-label"><strong>Istituto</strong></div>
            </div>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('denominazione')"
                              formControlName="denominazione" [focus]="true"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"></app-control-text>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('denominazioneBreve')"
                              formControlName="denominazioneBreve"></app-control-text>

            <app-control-select-model *ngIf="formEntitaOrganizzativa.contains('tipo')"
                                      [label]="'Tipo'"
                                      [items]="tipiEntitaOrganizzativa"
                                      [appendText]="'*'"
                                      [ttipAppend]="'required' | translate"
                                      formControlName="tipo"
                                      [allowClear]="true"
                                      [placeholder]="'Seleziona una tipologia'"
            >
            </app-control-select-model>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('sigla')"
                              formControlName="sigla"></app-control-text>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('idnsip')"
                              formControlName="idnsip"
                              [append]="'info'" [ttipAppend]="'nsip.info' | translate"></app-control-text>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('cdsuo')"
                              formControlName="cdsuo"
                              [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"></app-control-text>

            <div *ngIf="mode === modes.ISTITUTO_SEDE_PRINCIPALE">
                <div class="wr-label"><strong>Sede Principale</strong></div>
            </div>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('subIdnsip')"
                              formControlName="subIdnsip"
                              [append]="'info'" [ttipAppend]="'nsip.info' | translate"></app-control-text>

            <app-control-text *ngIf="formEntitaOrganizzativa.contains('subCdsuo')"
                              formControlName="subCdsuo"
                              [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"></app-control-text>

            <app-control-select-model formControlName="carattere"
                                      [allowClear]="true"
                                      [placeholder]="'Seleziona carattere'"
                                      [enums]="caratteri"
            ></app-control-select-model>

              <div class="wr-label"><strong>Dati geografici</strong></div>

              <app-entitalocale-create-modal (onCreate)="onEntitaLocaleCreate($event)"></app-entitalocale-create-modal>
              <form [formGroup]="formEntitaLocale">
                  <app-control-select-model
                          [path]="entitaLocaleService.getSelect2Mapping()"
                          [placeholder]="'Nessuna entita locale selezionata'"
                          [baseBuilder]="entitaLocaleBuilder"
                          [template]="entitaLocaleTemplate"
                          formControlName="entitaLocale"
                          [showAsList]="true"
                  >
                  </app-control-select-model>

              </form>

              <div class="wr-label"><strong>Contatti</strong></div>

              <app-control-text [prepend]="'envelope-o'" formControlName="email"></app-control-text>
              <app-control-text [prepend]="'envelope'" formControlName="pec"></app-control-text>
              <app-control-text [prepend]="'globe'" formControlName="sitoweb"></app-control-text>
              <app-control-text [prepend]="'fax'" formControlName="fax"></app-control-text>
              <app-control-text [prepend]="'phone'" formControlName="telefono"></app-control-text>
              <app-control-text formControlName="telefono2"></app-control-text>
              <app-control-text formControlName="telefono3"></app-control-text>

          </form>


          <div class="row">
              <div class="container">

                  <button class="btn btn-outline-secondary float-start me-1" (click)="onBack()">
                      Annulla </button>

                  <button class="btn btn-primary float-end mt-2 mb-2" [disabled]="!isWizardValid()"
                          (click)="onWizardSubmit()">
                      Salva In Gerarchia</button>
              </div>

      </div>

    </div>

  `,
    standalone: false
})
export class GerarchiaTreeWizardComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public caratteri = Carattere.values();

  public modes = WizardMode;
  public mode: WizardMode;

  public entitaLocaleBuilder = JsonBaseBuilder.jsonToEntitaLocale;
  public entitaLocaleTemplate = Select2Template.entitaLocale;

  public wizard: Wizard;

  public formCalendar: FormGroup;                  // form sulle date
  public formEntitaOrganizzativa: FormGroup;       // form se si deve creare una nuova entita organizzativa
  public formEntitaLocale: FormGroup;              // form selezione entità locale
  public formInitialized = false;

  public tipoGerarchia: TipoGerarchia;
  public gerarchia: Gerarchia;
  public dataRif: Date;

  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoGerarchiaService: TipoGerarchiaService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected gerarchiaTreeWizardService: GerarchiaTreeWizardService,
                     protected router: Router, protected route: ActivatedRoute,
                     private injector: Injector,
                     private changeDetector: ChangeDetectorRef) {}

  public ngOnInit() {

    this.wizard = new Wizard([
      new WizardItem(1, 'calendar'),
      new WizardItem(2, 'cube'),
      new WizardItem(3, 'map-marker')
    ]);

    this.route.queryParams.subscribe((queryParams) => {
      this.mode = queryParams['wizardMode'] ? +queryParams['wizardMode'] : WizardMode.GENERALE;
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      if ((this.gerarchia || this.tipoGerarchia) && this.dataRif) {
        this.initializeForms();
      }
      const gerarchiaId = queryParams['gerarchiaId'];
      if (gerarchiaId) {
        this.gerarchiaService.getById(gerarchiaId).subscribe(
          (entity: Gerarchia) => {
            this.gerarchia = entity;
            if (this.gerarchia && this.dataRif) {
              this.initializeForms();
            }
          }
        );
      }
      const tipoGerarchiaId = queryParams['tipoGerarchiaId'];
      if (tipoGerarchiaId) {
        this.tipoGerarchiaService.getById(tipoGerarchiaId).subscribe(
          (entity: TipoGerarchia) => {
            this.tipoGerarchia = entity;
            if (this.tipoGerarchia && this.dataRif) {
              this.initializeForms();
            }
          }
        );
      }
    });

    this.breadcrumbs = new Breadcrumbs().withModule(MODULE_ANAGRAFICA)
      .withRoute(GerarchiaTreeService.INTERNAL_ROUTE) // gerarchia-tree
      .addFromRoute('', GerarchiaTreeService.INTERNAL_ROUTE)
      .addFromRoute(GerarchiaTreeWizardService.INTERNAL_ROUTE, // tree-wizard
        GerarchiaTreeWizardService.INTERNAL_ROUTE, true);
  }

  // ------------------------------
  // Build forms
  // ------------------------------

  private initializeForms() {
    const fineValidita = this.gerarchia ? this.gerarchia.fineValidita : null;
    this.buildFormCalendar(this.dataRif, fineValidita);
    this.buildFormEntitaOrganizzativa(this.dataRif, fineValidita);
    this.buildFormEntitaLocale();
    this.formInitialized = true;
  }

  public isFormInitialized() {
    return this.formEntitaOrganizzativa && this.formCalendar && this.formEntitaLocale && this.formInitialized;
  }

  public buildFormEntitaOrganizzativa(inizio, fine) {

    const idnsipUnique = new UniqueFieldValidator(this.injector, null, EntitaOrganizzativaService, 'existingIdnsip');

    this.tipoEntitaOrganizzativaService.forChild(this.gerarchia, this.tipoGerarchia, inizio, fine).subscribe( (result) => {
      this.tipiEntitaOrganizzativa = result;

      const formEntitaOrganizzativa = new FormGroup({});

      formEntitaOrganizzativa.addControl('denominazione', new FormControl(null, [Validators.required]));
      formEntitaOrganizzativa.addControl('denominazioneBreve', new FormControl(null));
      formEntitaOrganizzativa.addControl('sigla', new FormControl(null));

      formEntitaOrganizzativa.addControl('cdsuo', new FormControl(null,
        [Validators.minLength(6), Validators.maxLength(6)]));
      formEntitaOrganizzativa.addControl('idnsip', new FormControl(null,
        [Validators.minLength(6), Validators.maxLength(6)], [idnsipUnique.validator.bind(idnsipUnique)]));
      formEntitaOrganizzativa.addControl('carattere', new FormControl(null));
      formEntitaOrganizzativa.addControl('email', new FormControl(null, [Validators.email]));
      formEntitaOrganizzativa.addControl( 'pec', new FormControl(null, [Validators.email]));
      formEntitaOrganizzativa.addControl( 'sitoweb', new FormControl(null));
      formEntitaOrganizzativa.addControl(  'telefono', new FormControl(null, [telefonoValidator]));
      formEntitaOrganizzativa.addControl(  'telefono2', new FormControl(null, [telefonoValidator]));
      formEntitaOrganizzativa.addControl(  'telefono3', new FormControl(null, [telefonoValidator]));
      formEntitaOrganizzativa.addControl('fax', new FormControl(null, [telefonoValidator]));

      if (this.mode === WizardMode.GENERALE) {
        formEntitaOrganizzativa.addControl('tipo', new FormControl(this.tipiEntitaOrganizzativa[0],
          [Validators.required]));
      }

      if (this.mode === WizardMode.ISTITUTO_SEDE_PRINCIPALE) {
        // i dati aggiuntivi della sede principale
        formEntitaOrganizzativa.addControl('subIdnsip', new FormControl(null,
          [Validators.minLength(6), Validators.maxLength(6)],
          [idnsipUnique.validator.bind(idnsipUnique)]));
        formEntitaOrganizzativa.addControl('subCdsuo', new FormControl(null,
          [Validators.minLength(6), Validators.maxLength(6)]));
      }

      if (this.mode === WizardMode.SEDE_PRINCIPALE || this.mode === WizardMode.SEDE_SECONDARIA ) {
        // in questo caso per questi campi viene usato il valore dell'istituto
        formEntitaOrganizzativa.removeControl('denominazione');
        formEntitaOrganizzativa.removeControl('denominazioneBreve');
        formEntitaOrganizzativa.removeControl('sigla');
      }

      this.formEntitaOrganizzativa = formEntitaOrganizzativa;

    });
  }

  public buildFormCalendar(inizio, fine) {
    if (this.gerarchia) {
      const periodValidator = new PeriodValidator(this.gerarchia.getInizio(), this.gerarchia.getFine());
      this.formCalendar = new FormGroup({
        inizioValidita: new FormControl(inizio, [Validators.required,
          periodValidator.validator.bind(periodValidator)]),
        fineValidita: new FormControl(fine),
      });

      // Quando cambiano le date devo reinizializzare i tipi entita organizzativa abilitati
      this.formCalendar.valueChanges.subscribe((changes) => {
        this.updateTipo(changes.inizioValidita, changes.fineValidita);
      });
      return;
    }

    // nuova radice, capire quale validazione effetture.
    this.formCalendar = new FormGroup({
      inizioValidita: new FormControl(inizio, [Validators.required]),
      fineValidita: new FormControl(fine),
    });

  }

  public buildFormEntitaLocale() {
    if (this.gerarchia || this.tipoGerarchia) {
      this.formEntitaLocale = new FormGroup({
        entitaLocale: new FormControl(null)
      });
    }
  }

  // ------------------------------
  // Creazione entità locale
  // ------------------------------

  public onEntitaLocaleCreate(entitaLocale: EntitaLocale) {
    this.formEntitaLocale.patchValue({'entitaLocale': entitaLocale});
    this.changeDetector.detectChanges();
  }


  // ------------------------------
  // Metodi check status forms
  // ------------------------------

  public isWizardValid() {
    return this.formCalendar && this.formCalendar.valid
      && this.formEntitaOrganizzativa && this.formEntitaOrganizzativa.valid
      && this.formEntitaLocale && this.formEntitaLocale.valid;
  }

  // ------------------------------
  // Submit
  // ------------------------------

  public onWizardSubmit() {

    const entity = new GerarchiaTreeWizard(null);

    entity.mode = this.mode;

    if (this.gerarchia) {
      entity.tipoGerarchia = this.gerarchia.tipo;
      entity.padre = this.gerarchia.figlio;
    }
    if (this.tipoGerarchia) {
      entity.tipoGerarchia = this.tipoGerarchia;
      entity.padre = null;
    }

    entity.inizioValidita = this.formCalendar.value.inizioValidita;
    entity.fineValidita = this.formCalendar.value.fineValidita;

    entity.entitaLocale = this.formEntitaLocale.value.entitaLocale;
    entity.denominazione = this.formEntitaOrganizzativa.value.denominazione;
    entity.denominazioneBreve = this.formEntitaOrganizzativa.value.denominazioneBreve;
    entity.sigla = this.formEntitaOrganizzativa.value.sigla;
    entity.idnsip = this.formEntitaOrganizzativa.value.idnsip;
    entity.cdsuo = this.formEntitaOrganizzativa.value.cdsuo;
    entity.carattere = this.formEntitaOrganizzativa.value.carattere;
    entity.tipo = this.formEntitaOrganizzativa.value.tipo;

    entity.email = this.formEntitaOrganizzativa.value.email;
    entity.pec = this.formEntitaOrganizzativa.value.pec;
    entity.telefono = this.formEntitaOrganizzativa.value.telefono;
    entity.telefono2 = this.formEntitaOrganizzativa.value.telefono2;
    entity.telefono3 = this.formEntitaOrganizzativa.value.telefono3;
    entity.sitoweb = this.formEntitaOrganizzativa.value.sitoweb;
    entity.fax = this.formEntitaOrganizzativa.value.fax;

    entity.subIdnsip = this.formEntitaOrganizzativa.value.subIdnsip;
    entity.subCdsuo = this.formEntitaOrganizzativa.value.subCdsuo;

    this.gerarchiaTreeWizardService.save(entity).subscribe(
      (instance) => {
        return this.router.navigate(['../'],
          { relativeTo: this.route, queryParams: this.getQueryParams(instance.figlioId) });
      }
    );
  }

  public onBack() {
    const figlioId = this.gerarchia ? this.gerarchia.figlio.getId() : null;
    return this.router.navigate(['../'],
      { relativeTo: this.route, queryParams: this.getQueryParams(figlioId) });
  }


  // ------------------------------
  // Metodi di supporto
  // ------------------------------

  /**
   * Quando vengono modificate le date scarico i tipi attivi.
   * Quello preselezionato resta solo se appartiene alla nuova lista.
   * @param inizio
   * @param fine
   */
  private updateTipo(inizio, fine) {

    // prelevare i nuovi, ricreare il form control, assegnare come valore quello precedente se ancora presente.
    this.tipoEntitaOrganizzativaService.forChild(this.gerarchia, this.tipoGerarchia, inizio, fine).subscribe( (result) => {
      if (result.length === 0) {
        // TODO: errore a livello di form, non esistono tipi attivi per le date specificate
        throw new Error('non esistono tipi attivi per le date specificate');
      }
      this.tipiEntitaOrganizzativa = result;
      let value = this.formEntitaOrganizzativa.value.tipo;
      if (value) {
        let exists = false;
        result.forEach(tipo => {
          if (tipo.getId() === value.getId()) {
            exists = true;
          }
        });
        if (!exists) {
          value = null;
        }
      }
      this.formEntitaOrganizzativa.removeControl('tipo');
      this.formEntitaOrganizzativa.addControl('tipo', new FormControl(value));
    });
  }

  public getTitle() {
    if (this.mode === WizardMode.GENERALE) {
      return 'tree-wizard';
    }
    if (this.mode === WizardMode.ISTITUTO) {
      return 'nuovo.istituto.in.gerarchia';
    }
    if (this.mode === WizardMode.ISTITUTO_SEDE_PRINCIPALE) {
      return 'nuovo.istituto.sede.in.gerarchia';
    }
    if (this.mode === WizardMode.SEDE_PRINCIPALE) {
      return 'nuova.sedeprincipale.in.gerarchia';
    }
    if (this.mode === WizardMode.SEDE_SECONDARIA) {
      return 'nuova.sedesecondaria.in.gerarchia';
    }
  }

  public getBreadcrumbs(): Breadcrumbs {
    return this.breadcrumbs;
  }

  public getQueryParams(id) {
    return {'ref': '' + id };
  }

}



