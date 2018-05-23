import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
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
import {TipoEntitaLocaleService} from '../../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap';
import {EntitaLocaleEditFormComponent} from '../../entitalocale/entitalocale-edit-form.component';
import {Subject} from 'rxjs/Subject';
import {SpringError} from '../../../common/model/spring-error.model';
import {EntitaLocale} from '../../entitalocale/entitalocale.model';
import {PeriodValidator} from '../../../common/validation/period-validator.model';
import {GerarchiaTreeWizard} from './gerarchia-tree-wizard.model';
import {GerarchiaTreeWizardService} from './gerarchia-tree-wizard.service';
import {WizardMode} from './wizard-mode.enum';
import {Breadcrumbs} from '../../../common/model/breadcrumbs.model';
import {MODULE_ANAGRAFICA} from '../../../app-routing.module';
import {GerarchiaTreeService} from '../gerarchia-tree.service';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../../+configurazione/tipogerarchia/tipogerarchia.service';
import {TipoGerarchiaStrutturaService} from '../../../+configurazione/tipogerarchiastruttura/tipogerarchiastruttura.service';

@Component({
  selector: 'app-gerarchia-tree-wizard',
  template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-title [title]="getTitle()"></app-layout-title>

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

      <div *ngIf="tipoGerarchia">
        <p>
          <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="pl-1">{{ tipoGerarchia.getLabel() }}</em>
        </p>
        <p>
          Difinisci un nuovo nodo radice nella gerarchia.
        </p>
      </div>

    </alert>

    <app-wizard [wizard]="wizard">

      <!-- CALENDAR -->

      <app-wizard-item-content
        *ngIf="isFormCalendarActive()"
        [wizard]="wizard"
        [valid]="formCalendar && formCalendar.valid">
        <form [formGroup]="formCalendar">
          <app-control-datepicker formControlName="inizioValidita"
                                  [appendText]="'*'"
                                  [ttipAppend]="'required' | translate"></app-control-datepicker>
          <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>
        </form>
      </app-wizard-item-content>

      <!-- ENTITA ORGANIZZATIVA -->

      <app-wizard-item-content
        *ngIf="isFormEntitaOrganizzativaActive()"
        [wizard]="wizard"
        [valid]="formEntitaOrganizzativa && formEntitaOrganizzativa.valid">
        <form [formGroup]="formEntitaOrganizzativa">

          <div *ngIf="mode === modes.ISTITUTO_SEDE_PRINCIPALE" class="mb-4">
            <strong>Dati dell'Istituto</strong>
          </div>

          <app-control-text *ngIf="formEntitaOrganizzativa.contains('denominazione')"
                            formControlName="denominazione" [focus]="true"
                            [appendText]="'*'"
                            [ttipAppend]="'required' | translate"></app-control-text>

          <app-control-text *ngIf="formEntitaOrganizzativa.contains('denominazionebreve')"
                            formControlName="denominazionebreve"></app-control-text>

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

          <div *ngIf="mode === modes.ISTITUTO_SEDE_PRINCIPALE" class="mb-4">
            <strong>Dati della Sede principale</strong>
          </div>

          <app-control-text *ngIf="formEntitaOrganizzativa.contains('subIdnsip')"
                            formControlName="subIdnsip"
                            [append]="'info'" [ttipAppend]="'nsip.info' | translate"></app-control-text>

          <app-control-text *ngIf="formEntitaOrganizzativa.contains('subCdsuo')"
                            formControlName="subCdsuo"
                            [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"></app-control-text>

        </form>
      </app-wizard-item-content>

      <!-- ENTITA LOCALE -->

      <app-wizard-item-content
        *ngIf="isFormEntitaLocaleActive()"
        [wizard]="wizard"
        [wizardValid]="isWizardValid()"
        [valid]="formEntitaLocale && formEntitaLocale.valid"
        (onWizardSubmit)="onWizardSubmit()">
        <button class="btn btn-sm btn-light float-right mb-2 mr-4"
                (click)="creaEntitaLocale()">Nuova entita locale</button>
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
      </app-wizard-item-content>

    </app-wizard>

    <div class="row">
      <div class="container">
        <button class="btn btn-secondary float-left mt-2 mb-2" (click)="onBack()"> <i class="fa fa-arrow-circle-left"></i> Indietro</button>
      </div>
    </div>

  `
})
export class GerarchiaTreeWizardComponent implements OnInit {

  public breadcrumbs: Breadcrumbs;

  public modes = WizardMode;
  public mode: WizardMode;

  public entitaLocaleBuilder = JsonBaseBuilder.jsonToEntitaLocale;
  public entitaLocaleTemplate = Select2Template.entitaLocale;

  public wizard: Wizard;

  public formCalendar: FormGroup;                  // form sulle date
  public formEntitaOrganizzativa: FormGroup;       // form se si deve creare una nuova entita organizzativa
  public formEntitaLocale: FormGroup;              // form selezione entità locale
  public formEntitaLocaleCreate: FormGroup;        // form creazione entità locale

  public tipoGerarchia: TipoGerarchia;
  public gerarchia: Gerarchia;
  public dataRif: Date;

  public tipiEntitaLocale: TipoEntitaLocale[];
  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public entitaLocaleCreateModalRef: BsModalRef;
  public onCreateEntitaLocale = new Subject<any>();
  public onCancelEntitaLocale = new Subject<any>();

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoGerarchiaService: TipoGerarchiaService,
                     protected tipoEntitaLocaleService: TipoEntitaLocaleService,
                     protected tipoGerarchiaStrutturaService: TipoGerarchiaStrutturaService,
                     protected gerarchiaTreeWizardService: GerarchiaTreeWizardService,
                     protected router: Router, protected route: ActivatedRoute,
                     private changeDetector: ChangeDetectorRef,
                     private modalService: BsModalService) {}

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
  }

  public buildFormEntitaOrganizzativa(inizio, fine) {

    this.tipoGerarchiaStrutturaService
      .tipiEntitaOrganizzativa(this.tipoGerarchia, this.gerarchia, inizio, fine).subscribe( (result) => {
      this.tipiEntitaOrganizzativa = result;

      if (this.mode === WizardMode.GENERALE) {
        this.formEntitaOrganizzativa = new FormGroup({
          denominazione: new FormControl(null, [Validators.required]),
          denominazionebreve: new FormControl(null),
          sigla: new FormControl(null),
          idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          carattere: new FormControl(null),
          tipo: new FormControl(this.tipiEntitaOrganizzativa[0], [Validators.required])
        });
      }
      if (this.mode === WizardMode.ISTITUTO) {
        this.formEntitaOrganizzativa = new FormGroup({
          denominazione: new FormControl(null, [Validators.required]),
          denominazionebreve: new FormControl(null),
          sigla: new FormControl(null),
          idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          carattere: new FormControl(null)
        });
      }
      if (this.mode === WizardMode.SEDE_SECONDARIA || this.mode === WizardMode.SEDE_PRINCIPALE) {
        this.formEntitaOrganizzativa = new FormGroup({
          idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          carattere: new FormControl(null)
        });
      }

      if (this.mode === WizardMode.ISTITUTO_SEDE_PRINCIPALE) {
        this.formEntitaOrganizzativa = new FormGroup({
          denominazione: new FormControl(null, [Validators.required]),
          denominazionebreve: new FormControl(null),
          sigla: new FormControl(null),
          idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          cdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          carattere: new FormControl(null),
          subIdnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
          subCdsuo: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        });
      }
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
// Modale creazione entità locale
// ------------------------------

  public creaEntitaLocale() {

    this.openModal();

    this.onCreateEntitaLocale.subscribe( () => {

      const entitaLocale = new EntitaLocale(
        null,
        this.formEntitaLocaleCreate.value.descr,
        this.formEntitaLocaleCreate.value.tipo,
        this.formEntitaLocaleCreate.value.codiceIstat,
        this.formEntitaLocaleCreate.value.inizioValidita,
        this.formEntitaLocaleCreate.value.fineValidita,
        null,
        this.formEntitaLocaleCreate.value.entitaOrganizzative
      );
      entitaLocale['indirizzoPrincipale'] = this.formEntitaLocaleCreate.value.indirizzoPrincipale;
      entitaLocale['altriIndirizzi'] = this.formEntitaLocaleCreate.value.altriIndirizzi;

      this.entitaLocaleService.save(entitaLocale).subscribe(
        (entity) => {
          this.formEntitaLocale.patchValue({'entitaLocale': entity});
          this.changeDetector.detectChanges();
        },
        (springError: SpringError) => {
          console.log('ERRORE');
          console.log(springError);           // messaggio di errore in notifica
        });
    });

  }

  private openModal() {

    this.tipoEntitaLocaleService.getAll().subscribe( (result) => {
      this.tipiEntitaLocale = result;

      const config = {
        ignoreBackdropClick: true,
        keyboard: false,
        class: 'modal-dialog-centered modal-lg'
      };
      this.entitaLocaleCreateModalRef = this.modalService.show(EntitaLocaleEditFormComponent, config);
      this.entitaLocaleCreateModalRef.content.onCreateEntitaLocale = this.onCreateEntitaLocale;
      this.entitaLocaleCreateModalRef.content.onCancelEntitaLocale = this.onCancelEntitaLocale;

      this.formEntitaLocaleCreate = new FormGroup({
        descr: new FormControl(null),
        tipo: new FormControl(result[0]),
        entitaOrganizzative: new FormControl([]),
        indirizzoPrincipale: new FormControl(null),
        altriIndirizzi: new FormControl([]),
        codiceIstat: new FormControl(null),
        inizioValidita: new FormControl(null),
        fineValidita: new FormControl(null),
      });
      this.entitaLocaleCreateModalRef.content.form = this.formEntitaLocaleCreate;
      this.entitaLocaleCreateModalRef.content.tipi = this.tipiEntitaLocale;
      this.entitaLocaleCreateModalRef.content.noEntitaOrganizzative = true;
      this.entitaLocaleCreateModalRef.content.asModal = true;
    });
  }

// ------------------------------
// Metodi check status forms
// ------------------------------

  public isFormCalendarActive() {
    return this.wizard.active.id === 1 && this.formCalendar;
  }

  public isFormEntitaOrganizzativaActive() {
    return this.wizard.active.id === 2 && this.formEntitaOrganizzativa;
  }

  public isFormEntitaLocaleActive() {
    return this.wizard.active.id === 3 && this.formEntitaLocale;
  }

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
    entity.denominazionebreve = this.formEntitaOrganizzativa.value.denominazionebreve;
    entity.sigla = this.formEntitaOrganizzativa.value.sigla;
    entity.idnsip = this.formEntitaOrganizzativa.value.idnsip;
    entity.cdsuo = this.formEntitaOrganizzativa.value.cdsuo;
    entity.carattere = this.formEntitaOrganizzativa.value.carattere;
    entity.tipo = this.formEntitaOrganizzativa.value.tipo;

    entity.subIdnsip = this.formEntitaOrganizzativa.value.subIdnsip;
    entity.subCdsuo = this.formEntitaOrganizzativa.value.subCdsuo;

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
    this.tipoGerarchiaStrutturaService
      .tipiEntitaOrganizzativa(this.tipoGerarchia, this.gerarchia, inizio, fine).subscribe( (result) => {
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

}



