import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import 'rxjs/add/operator/debounceTime';
import 'rxjs/add/operator/distinctUntilChanged';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {ActivatedRoute, Router} from '@angular/router';
import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Wizard} from '../../common/model/wizard.model';
import {WizardItem} from '../../common/model/wizard-item.model';
import {Gerarchia} from '../gerarchia/gerarchia.model';
import {GerarchiaService} from '../gerarchia/gerarchia.service';
import {EntitaLocaleService} from '../entitalocale/entitalocale.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {Select2Template} from '../../common/template/select2-template';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {BsModalRef, BsModalService} from 'ngx-bootstrap';
import {EntitaLocaleEditFormComponent} from '../entitalocale/entitalocale-edit-form.component';
import {Subject} from 'rxjs/Subject';
import {SpringError} from '../../common/model/spring-error.model';
import {ValidationHelper} from '../../common/validation/validation-helper';
import {EntitaLocale} from '../entitalocale/entitalocale.model';
import {PeriodValidator} from '../../common/validation/period-validator.model';

@Component({
  selector: 'app-gerarchia-tree-wizard',
  template: `
    <app-layout-title [title]="'Nuova entità organizzativa in gerarchia'"></app-layout-title>
    <alert type="info">
      <div *ngIf="gerarchia">
        <p>
          <strong> <i class="fa fa-sitemap"></i> Tipo Gerarchia</strong> <em class="pl-1">{{ gerarchia.tipo.getLabel() }}</em>
        </p>
        <p>
          <strong> <i class="fa fa-cube"></i> Entita Organizzativa Padre</strong> <em class="pl-1">{{ gerarchia.figlio.getLabel() }}</em>
        </p>
      </div>
    </alert>

        <app-wizard [wizard]="wizard">

          <form *ngIf="wizard.active.id === 1 && formCalendar" [formGroup]="formCalendar">

            <!--<p>-->
              <!--<strong>Validità</strong>-->
            <!--</p>-->

            <app-control-datepicker [label]="'iniziovalidita'" formControlName="inizioValidita"
                                    [appendText]="'*'"
                                    [ttipAppend]="'required' | translate"></app-control-datepicker>

            <app-control-datepicker [label]="'finevalidita'" formControlName="fineValidita"></app-control-datepicker>

            {{ formCalendar.valid }}

          </form>

          <form *ngIf="wizard.active.id === 2 && formEntitaOrganizzativa" [formGroup]="formEntitaOrganizzativa" (ngSubmit)="onSubmit()">

            <!--<p>-->
              <!--<strong>Nuova Entita Organizzativa</strong>-->
            <!--</p>-->
            <app-control-text formControlName="denominazione" [focus]="true"
                              [appendText]="'*'"
                              [ttipAppend]="'required' | translate"
            ></app-control-text>

            <app-control-text formControlName="denominazionebreve"></app-control-text>

            <app-control-select-model
              [label]="'Tipo'"
              [items]="tipiEntitaOrganizzativa"
              [appendText]="'*'"
              [ttipAppend]="'required' | translate"
              formControlName="tipo"
            >
            </app-control-select-model>

            <app-control-text formControlName="sigla"></app-control-text>

            <app-control-text formControlName="idnsip"
                              [append]="'info'" [ttipAppend]="'nsip.info' | translate"
            ></app-control-text>

            <app-control-text formControlName="cdsuo"
                              [append]="'info'" [ttipAppend]="'cdsuo.info' | translate"
            ></app-control-text>
          </form>

          <div *ngIf="wizard.active.id === 3 && formEntitaLocale">

            <button class="btn btn-sm btn-light float-right mb-2 mr-4"
                    (click)="creaEntitaLocale()">Nuova entita locale</button>

            <form [formGroup]="formEntitaLocale" (ngSubmit)="onSubmit()">
              <app-control-select-model
                [path]="entitaLocaleService.getSelect2Mapping()"
                [placeholder]="'Seleziona una entita locale'"
                [baseBuilder]="entitaLocaleBuilder"
                [template]="entitaLocaleTemplate"
                formControlName="entitaLocale"
                [showAsList]="true"
              >
              </app-control-select-model>

            </form>

          </div>

        </app-wizard>


<!--    <div class="progress">
      <div class="progress-bar bg-success" role="progressbar"
           style="width: 33%" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
    </div>-->

  `
})
export class GerarchiaTreeWizardComponent implements OnInit {

  public entitaLocaleBuilder = JsonBaseBuilder.jsonToEntitaLocale;
  public entitaLocaleTemplate = Select2Template.entitaLocale;

  public wizard: Wizard;

  public formCalendar: FormGroup;
  public formEntitaOrganizzativa: FormGroup;
  public formEntitaLocale: FormGroup;
  public formEntitaLocaleCreate: FormGroup;

  public gerarchia: Gerarchia;

  public tipiEntitaLocale: TipoEntitaLocale[];
  public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[];

  public entitaLocaleCreateModalRef: BsModalRef;
  public onCreateEntitaLocale = new Subject<any>();
  public onCancelEntitaLocale = new Subject<any>();

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaService: GerarchiaService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected tipoEntitaLocaleService: TipoEntitaLocaleService,
                     protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected router: Router, protected route: ActivatedRoute,
                     private changeDetector: ChangeDetectorRef,
                     private modalService: BsModalService) {}

  public ngOnInit() {

    this.wizard = new Wizard([
      new WizardItem(1, 'calendar'),
      new WizardItem(2, 'cube'),
      new WizardItem(3, 'map-marker')
    ]);

    this.route.params.subscribe((params) => {
      const gerarchiaId = params['gerarchiaId'];
      if (gerarchiaId) {
        this.gerarchiaService.getById(gerarchiaId).subscribe(
          (entity: Gerarchia) => {
            this.gerarchia = entity;
            this.buildFormCalendar();
            this.buildForm();
            this.buildEntitaLocale();
            this.buildCreateEntitaLocale();
          }
        );
      }
    });

  }

  public buildForm() {
    this.tipoEntitaOrganizzativaService.getAll().subscribe( (result) => {
      this.tipiEntitaOrganizzativa = result;
      this.formEntitaOrganizzativa = new FormGroup({

        figlioguida: new FormControl(false),
        figlio: new FormControl(null),
        iniziovalidita: new FormControl(null, [Validators.required]),
        finevalidita: new FormControl(null),

        denominazione: new FormControl('', [Validators.required]),
        denominazionebreve: new FormControl(''),
        sigla: new FormControl(''),
        idnsip: new FormControl(null, [Validators.minLength(6), Validators.maxLength(6)]),
        cdsuo: new FormControl(null,  [Validators.minLength(6), Validators.maxLength(6)]),
        carattere: new FormControl(''),
        tipo: new FormControl(this.tipiEntitaOrganizzativa[0])
      });
    });
  }

  public buildFormCalendar() {
    if (this.gerarchia) {
      const periodValidator = new PeriodValidator(this.gerarchia.inizioValidita, this.gerarchia.fineValidita);
      this.formCalendar = new FormGroup({
        inizioValidita: new FormControl(this.gerarchia.getInizio(), [Validators.required,
          periodValidator.validator.bind(periodValidator)]),
        fineValidita: new FormControl(this.gerarchia.getFine()),
      });
    }
  }

  public buildEntitaLocale() {
    if (this.gerarchia) {
      this.formEntitaLocale = new FormGroup({
        entitaLocale: new FormControl(null)
      });
    }
  }

  public buildCreateEntitaLocale() {
    this.tipoEntitaLocaleService.getAll().subscribe( (result) => {
      this.tipiEntitaLocale = result;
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
    });
  }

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

    this.onCancelEntitaLocale.subscribe( () => {
      this.buildCreateEntitaLocale();
    });
  }

  private openModal() {
    const config = {
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered modal-lg'
    };
    this.entitaLocaleCreateModalRef = this.modalService.show(EntitaLocaleEditFormComponent, config);
    this.entitaLocaleCreateModalRef.content.onCreateEntitaLocale = this.onCreateEntitaLocale;
    this.entitaLocaleCreateModalRef.content.onCancelEntitaLocale = this.onCancelEntitaLocale;
    this.entitaLocaleCreateModalRef.content.form = this.formEntitaLocaleCreate;
    this.entitaLocaleCreateModalRef.content.tipi = this.tipiEntitaLocale;
    this.entitaLocaleCreateModalRef.content.noEntitaOrganizzative = true;
    this.entitaLocaleCreateModalRef.content.asModal = true;
  }

}



