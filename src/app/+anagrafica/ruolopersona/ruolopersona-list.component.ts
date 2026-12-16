
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, TemplateRef} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {ContestoService} from '../../+configurazione/contesto/contesto.service';
import {Select2Template} from '../../common/template/select2-template';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {JsonBaseBuilder} from '../../common/builder/json-base-builder';
import {NavigationService} from '../../core/navigation.service';
import {Observable, of} from 'rxjs';
import {Contesto} from '../../+configurazione/contesto/contesto.model';
import {switchMap} from 'rxjs/operators';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';
import {BsModalRef, BsModalService} from 'ngx-bootstrap/modal';
import {Permission} from '../../common/model/permission.enum';
import {AzioneRiga} from '../../shared/tags/table/table-item.component';
import {StatoRuoloPersona} from './statoruolopersona.enum';
import {ServiceReg} from '../../auth/auth.module';
import { RuoloPersonaEditComponent } from './ruolopersona-edit.component';
import { RuoloPersonaShowComponent } from './ruolopersona-show.component';
import { CommonModalListComponent } from '../../common/controller/common-modal-list.component';
import { ApiMessageService } from '../../core/api-message.service';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';

@Component({
    selector: 'app-ruolopersona',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="getTitle()"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [inline]="true"
            [noLabel]="true"
            [prepend]="'graduation-cap'"
            [items]="ruoli"
            [showValidation]="false"
            [allowClear]="true"
            [placeholder]="'Tutti i ruoli'"
            [ttip]="'ruolo'"
            formControlName="ruolo"
          >
          </app-control-select-model>

          <app-control-text formControlName="persona"
                            [inline]="true"
                            [showValidation]="false"
                            [noLabel]="true"
                            [prepend]="'users'"
                            [ttip]="'persone'"
                            [placeholder]="'persone'">
          </app-control-text>

          <app-control-select-model
              [inline]="true"
              [noLabel]="true"
              [prepend]="'object-group'"
              [items]="contesti"
              [showValidation]="false"
              [allowClear]="true"
              [placeholder]="'Tutti i contesti'"
              [ttip]="'contesto'"
              formControlName="contesto">
          </app-control-select-model>

          <app-control-datepicker formControlName="data"
              [inline]="true" [noLabel]="true" [showValidation]="false"
              [ttip]="'ruolopersona'"></app-control-datepicker>

          <app-control-select-model
              [inline]="true"
              [noLabel]="true"
              [prepend]="'briefcase'"
              [showValidation]="false"
              [allowClear]="true"
              [placeholder]="'Tutti gli stati'"
              [ttip]="'stato'"
              [enums]="stato"
              [disable]="!isGestioneRuoliProvvisori"
              formControlName="stato">
          </app-control-select-model>

          <app-control-select-model
              [path]="entitaOrganizzativaService.getSelect2Mapping()"
              [pathParams]="{'data': getFilterFormValueData()}"
              [template]="entitaOrganizzativaSelect2"
              [baseBuilder]="entitaOrganizzativaBuilder"
              [inline]="true"
              [noLabel]="true"
              [prepend]="'cube'"
              [showValidation]="false"
              [allowClear]="true"
              [placeholder]="'Tutte le entità organizzative'"
              [ttip]="'entitaorganizzativa'"
              [disable]="entorgGerarchiaSearchId!=null"
              formControlName="entitaorganizzativa"
          ></app-control-select-model>

          <div *ngIf="entorgGerarchiaSearchId == null" class="filter-toggle"
               title="Quando scegli un’entità organizzativa mostra anche le assegnazioni delle strutture che dipendono da essa">
            <it-checkbox [toggle]="true" formControlName="includiSottostrutture" label="Includi sottostrutture"></it-checkbox>
          </div>

          <app-button-new *ngIf="!isGestioneRuoliProvvisori" [active]="canCreate" [openModal]="true" 
                                 (openCreateModal)="openCreateModal($event)"
                                 class="ms-auto" [route]="'create'" [queryParams]="getQueryParamsCreateButton()"></app-button-new>
          <app-button-csv [loading]="loadingCsv" (click)="getCsv()"></app-button-csv>

        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                       [count]="count" (onChangePage)="onChangePage($event)" [queryparams]="getQueryParamsCreateButton()"
                       [serviceAttachment]="service" [uploadEnabledAttachment]="!isGestioneRuoliProvvisori" [deleteEnabledAttachment]="!isGestioneRuoliProvvisori"
                       [openModal]="true" (openEditModal)="openEditModal($event)" (openShowModal)="openShowModal($event)"
                       [azioneRiga]="isGestioneRuoliProvvisori ? azioneConsolida : null" (azione)="chiediConsolida($event, confermaConsolida)">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [item]="item" (onDelete)="onDelete(item.getId())" [noEdit]="false">
              <div class="col-sm fw-bold">
                  <em tooltip="{{ 'ruolo' | translate }}"
                      placement="right"
                      triggers="mouseenter:mouseleave">{{ item.ruolo.getLabel() }}</em>
              </div>
              <div class="col-sm-6">
                  {{ item.persona.getLabel() }}
              </div>
              <div *ngIf="puoConsolidare(item)" class="col-sm-auto">
                  <button type="button" class="btn btn-success btn-xs btn-consolida" [disabled]="consolidando === item.getId()"
                          [attr.aria-label]="'Consolida ' + item.getLabel()" title="Rende definitiva l'assegnazione provvisoria"
                          (click)="chiediConsolida(item, confermaConsolida)">
                    <i class="fa fa-check me-1" aria-hidden="true"></i>Consolida
                  </button>
              </div>
          </app-list-item>
        </li>                       
      </app-list-layout>
    </div>
    <ng-template #confermaConsolida>
      <div class="ace-confirm" role="alertdialog" aria-labelledby="consolida-title" aria-describedby="consolida-text">
        <div class="ace-confirm-head">
          <span class="ace-confirm-icon ace-confirm-icon-ok" aria-hidden="true"><i class="fa fa-check"></i></span>
          <h2 class="ace-confirm-title" id="consolida-title">Confermi il consolidamento?</h2>
          <button type="button" class="btn-close ace-confirm-close" aria-label="Chiudi" (click)="confermaRef.hide()"></button>
        </div>
        <div class="ace-confirm-body" id="consolida-text">
          <p class="ace-confirm-label">{{ daConsolidare?.ruolo?.getLabel() }}</p>
          <p class="mb-1">{{ daConsolidare?.persona?.getLabel() }}</p>
          <p class="ace-confirm-hint">L'assegnazione da provvisoria diventa definitiva.</p>
        </div>
        <div class="ace-confirm-foot">
          <button type="button" class="btn btn-outline-secondary btn-sm" (click)="confermaRef.hide()">Annulla</button>
          <button type="button" class="btn btn-success btn-sm" (click)="consolida()">
            <i class="fa fa-check me-1" aria-hidden="true"></i>Consolida
          </button>
        </div>
      </div>
    </ng-template>

    <app-buttons-layout>
      <app-button-back *ngIf="back" [queryparams]="{ 'ref': showBackFragment()}" [route]="getBack()"></app-button-back>
    </app-buttons-layout>
    `,
    styles: [`
    .btn-consolida { padding: .2rem .6rem; font-size: .8rem; line-height: 1.3; white-space: nowrap; }
    `],
    standalone: false
})
export class RuoloPersonaListComponent extends CommonModalListComponent<RuoloPersona> implements OnInit, CommonListCsvInterface<RuoloPersona> {

  public entitaOrganizzativaBuilder = JsonBaseBuilder.jsonToEntitaOrganizzativa;
  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;
  public stato = StatoRuoloPersona.values();

  public items: RuoloPersona[] = [];
  public ruoli: Ruolo[];
  public contesti: Contesto[];

  public back;

  public form: FormGroup;

  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;
  public contestoSearchId: number;
  public contestoSearchSigla: string;
  public contestoSearch: Contesto;
  public dataRif: Date;
  public isGestioneRuoliProvvisori: boolean;

  public constructor(public service: RuoloPersonaService,
                     protected ruoloService: RuoloService,
                     protected contestoService: ContestoService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected modalService: BsModalService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, modalService, apiMessageService);
  }

  public beforeOnInit(): Observable<any> {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.contestoSearchId = queryParams['contestoSearchId'];
      this.dataRif = queryParams['dataRif'] ? new Date(queryParams['dataRif']) : new Date();
      this.back = queryParams['back'];
      this.contestoSearchSigla = queryParams['contestoSearchSigla'];
    }); 

    this.route.parent.data.subscribe(value=>this.isGestioneRuoliProvvisori=(value["service"]===ServiceReg.RUOLO_PERSONA_PROVV));

    return this.contestoService.getContesti(this.entorgGerarchiaSearchId!==undefined).pipe(switchMap((result) => {
      this.contesti = result;
      if (this.contestoSearchSigla) {
        this.contestoSearch = result.filter(contesto=>contesto.sigla==this.contestoSearchSigla)[0];
      }
      if (this.entorgGerarchiaSearchId) {
        if (result.length==1)
          this.contestoSearch = result[0];
        else if (this.contestoSearchId!== undefined) 
          this.contestoSearch = result.filter(contesto=>contesto.getId()==this.contestoSearchId)[0];
        else
          this.contestoSearch = result.filter(contesto=>contesto.sigla==="istituzionale")[0];

        return this.entitaOrganizzativaService.getById(this.entorgGerarchiaSearchId).pipe(switchMap((entity) => {
          this.entorgGerarchiaSearch = entity;
          this.navigationService.resetStatus(this.service.getRoute());
          return of(null);
         }));
      } else {
        return of(null);
      }
    }));
  }
  
  public setItems(items: RuoloPersona[]) {
    if (this.isGestioneRuoliProvvisori) {
      items = items.filter(item=>item.stato.getEnumValue()=='P'||item.stato.getEnumValue()=='E'||item.dataConsolidamento!==null);
      items.forEach( item=>{
        if (item.stato.getEnumValue()!='P')
          item.setPermissions(["SHOW"]);
      });
    }

    return this.items = items;
  }

  public getItems(): RuoloPersona[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      ruolo: new FormControl(null),
      persona: new FormControl(null),
      entitaorganizzativa: new FormControl(this.entorgGerarchiaSearch),
      includiSottostrutture: new FormControl(true),
      contesto: new FormControl(this.contestoSearch),
      // nei ruoli provvisori nessuna data di default: si vedono tutti, anche quelli che iniziano più avanti
      data: new FormControl(this.isGestioneRuoliProvvisori && !this.route.snapshot.queryParams['dataRif'] ? null : this.dataRif),
      fromGerarchia: new FormControl(this.entorgGerarchiaSearchId!==undefined),
      stato: new FormControl(this.isGestioneRuoliProvvisori?new StatoRuoloPersona('P'):new StatoRuoloPersona('D')),
      fromGestioneRuoliProvvisori: new FormControl(this.isGestioneRuoliProvvisori)
    });
  }

  public filterFormFetchOptions(): Observable<any> {
    return this.ruoloService.getAll().pipe(map((items) => {
      this.ruoli = items;
    }));
  }

  public getBack(): String {
    const backRoute = this.showBackRoute() ? this.showBackRoute() : '../..';
    return backRoute;
  }
  
  public showBackRoute() {
    return '/anagrafica/gerarchia-tree';
  }

  public showBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entorgGerarchiaSearch);
  }

  getFilterFormValueData() {
    return this.filterForm.value.data;
  }

  private getQueryParamsCreateButton() {
    if (this.filterForm !== undefined && this.filterForm.value.contesto!==undefined 
      && this.filterForm.value.contesto!==null) 
      return { 'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId, 
                'contestoSearchId': this.filterForm.value.contesto.getId(),
                'back': 1};
    else
      return { 'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId, 
                'back': 1};
  }

  public getTitle() {
    if (this.isGestioneRuoliProvvisori)
      return 'ruolipersona.provv';
    return 'ruolipersona';
  }

  public getCreateComponent() {
    return RuoloPersonaEditComponent;
  };

  public getEditComponent() {
    return RuoloPersonaEditComponent;
  };

  public getShowComponent() {
    return RuoloPersonaShowComponent;
  };

  public openCreateModal(entity) {
    super.openCreateModal(entity);
    this.modalRef.content.isGestioneRuoliProvvisori = this.isGestioneRuoliProvvisori;
    this.modalRef.content.queryParams = this.getQueryParamsCreateButton();
  }

  public openEditModal(entity) {
    super.openEditModal(entity);
    this.modalRef.content.isGestioneRuoliProvvisori = this.isGestioneRuoliProvvisori;
  }

  public openShowModal(entity) {
    super.openShowModal(entity);
    this.modalRef.content.isGestioneRuoliProvvisori = this.isGestioneRuoliProvvisori;
  }

  /** assegnazione in attesa di conferma nella modale di consolidamento */
  public daConsolidare: RuoloPersona = null;

  /** id dell'assegnazione in corso di consolidamento */
  public consolidando: number = null;

  public confermaRef: BsModalRef;

  /** pulsante «Consolida» sulle righe della tabella */
  public azioneConsolida: AzioneRiga = {
    etichetta: 'Consolida',
    titolo: 'Rende definitiva l\'assegnazione provvisoria',
    icona: 'fa-check',
    classe: 'btn-success',
    visibile: (item: RuoloPersona) => this.puoConsolidare(item)
  };

  /** Consolidabile dalla riga: solo nella gestione dei provvisori, se è provvisoria e si ha il permesso di modificarla. */
  public puoConsolidare(item: RuoloPersona): boolean {
    return this.isGestioneRuoliProvvisori && item.stato?.getEnumValue() === 'P' && item.hasPermission(Permission.UPDATE);
  }

  public chiediConsolida(item: RuoloPersona, template: TemplateRef<any>) {
    this.daConsolidare = item;
    this.confermaRef = this.modalService.show(template, {class: 'modal-dialog-centered ace-confirm-dialog'});
  }

  /**
   * Consolida come il pulsante «Consolida» della modifica: si rilegge l'assegnazione completa e si salva con gli
   * stessi campi che invia il form (il backend, salvando un provvisorio, lo rende definitivo).
   */
  public consolida() {
    const item = this.daConsolidare;
    this.confermaRef.hide();
    if (!item) {
      return;
    }
    this.consolidando = item.getId();
    this.changeDetector.markForCheck();
    this.service.getById(item.getId()).pipe(
      switchMap(entity => this.service.save(new RuoloPersona(entity.getId(),
        entity.persona,
        entity.ruolo,
        entity.entitaOrganizzativa,
        entity.note,
        entity.provvedimento,
        entity.getInizio() as any,
        entity.getFine() as any,
        null,
        false,
        entity.indennita,
        entity.importoIndennita,
        entity.soal,
        null,
        null)))
    ).subscribe({
      next: () => {
        this.consolidando = null;
        this.daConsolidare = null;
        this.filterForm.updateValueAndValidity({onlySelf: false, emitEvent: true});
      },
      error: () => {
        this.consolidando = null;
        this.changeDetector.markForCheck();
      }
    });
  }

  public initializeItem(item) {
    if (this.isGestioneRuoliProvvisori) {
      if (item.stato.getEnumValue()!='P')
          item.setPermissions(["SHOW"]);
    }
    return item;
  }
}