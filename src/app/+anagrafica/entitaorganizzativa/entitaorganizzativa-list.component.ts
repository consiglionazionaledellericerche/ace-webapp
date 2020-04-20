
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonListCsvComponent} from '../../common/controller/common-csv-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {Helpers} from '../../common/helpers/helpers';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import {TipoGerarchia } from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService } from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {ConfigService} from '../../core/config.service';
import {HttpClient} from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';

@Component({
  selector: 'app-entitaorganizzativa',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'entitaorganizzativa.list'"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">

          <app-control-select-model
            [allowClear]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'cubes'"
            [items]="tipientitaorganizzativa"
            [placeholder]="'Tutte le tipologie'"
            [showValidation]="false"
            [ttip]="'tipoentitaorganizzativa'"
            formControlName="tipo"
          >
          </app-control-select-model>

          <app-control-select-model
          [allowClear]="true"
          [inline]="true"
          [noLabel]="true"
          [prepend]="'search'"
          [items]="tipigerarchia"
          [placeholder]="'Entità non presente in gerarchia...'"
          [showValidation]="false"
          [ttip]="'tipogerarchia.filter.not.present'"
          formControlName="tipoGerarchia"
          >
          </app-control-select-model>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false" [ttip]="'validità'"></app-control-datepicker>

          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>

          <app-button-new [active]="canCreate"
                          class="ml-auto" [queryParams]="{'dataRif': getDataRif()}" [route]="'create'"></app-button-new>
          <app-button-csv (click)="getCsv()"></app-button-csv>
        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                       [count]="count" (onChangePage)="onChangePage($event)" [hasEditValidita]="true">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [hasEditValidita]="true" [item]="item" (onDelete)="onDelete(item.getId())">
            <div class="pl-2">
              <app-entitaorganizzativa-label [entity]="item"></app-entitaorganizzativa-label>
            </div>
          </app-list-item>
        </li>
      </app-list-layout>
    </div>

  `
})
export class EntitaOrganizzativaListComponent extends CommonListCsvComponent<EntitaOrganizzativa> implements OnInit {

  public items: EntitaOrganizzativa[] = [];

  public tipientitaorganizzativa: TipoEntitaOrganizzativa[];

  public tipigerarchia: TipoGerarchia[];

  public dataRif = new Date();

  public constructor(public service: EntitaOrganizzativaService,
                     private tipoService: TipoEntitaOrganizzativaService,
                     private tipoGerarchiaService: TipoGerarchiaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, configService, httpClient, apiMessageService);
  }

  public setItems(items: EntitaOrganizzativa[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      term: new FormControl(''),
      data: new FormControl(new Date()),
      tipo: new FormControl(null),
      tipoGerarchia: new FormControl(null)
    });
    return fg;
  }

  /**
   * Quando cambia il valore della data devo scaricare i nuovi tipi attivi.
   */
  public filterFormOnChangeHook() {
    this.dataRif = this.filterForm.value.data;
    this.tipoService.forSelect({'data': this.dataRif}).subscribe((items) => {
      this.tipientitaorganizzativa = items;
    });
    this.tipoGerarchiaService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipigerarchia = items;
    }));
  }

  /**
   * Se ho selezionato un tipo non attivo alla data non devo inviarlo.
   */
  filterFormValue() {
    if (!this.filterForm.value.tipo || this.filterForm.value.tipo.belongToPeriod(this.dataRif)) {
      return this.filterForm.value;
    }
    const value = this.filterForm.value;
    value['tipo'] = null;
    return value;
  }

  /**
   * Inizializzo i valori sync delle select.
   * @returns {Observable<any>}
   */
  filterFormFetchOptions(): Observable<any> {
    return this.tipoService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipientitaorganizzativa = items;
    })) && this.tipoGerarchiaService.forSelect({'data': this.dataRif}).pipe(map((items) => {
      this.tipigerarchia = items;
    }));
  }

  getDataRif() {
     return Helpers.formatDate(this.dataRif);
  }
}
