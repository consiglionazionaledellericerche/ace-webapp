import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoGerarchiaService} from '../tipogerarchia/tipogerarchia.service';
import {TipoGerarchiaStruttura} from './tipogerarchiastruttura.model';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura.service';
import {TipoEntitaOrganizzativaService} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoGerarchia} from '../tipogerarchia/tipogerarchia.model';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-tipogerarchiastruttura',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'tipogerarchiastruttura.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
      <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">

            <app-control-select-model
              [allowClear]="true"
              [inline]="true"
              [noLabel]="true"
              [prepend]="'sitemap'"
              [items]="tipiGerarchia"
              [placeholder]="'Tutti i tipi gerarchia'"
              [showValidation]="false"
              [ttip]="'tipogerarchia'"
              formControlName="tipoGerarchia"
            >
            </app-control-select-model>

            <!--<app-control-select-model-->
              <!--[allowClear]="true"-->
              <!--[inline]="true"-->
              <!--[noLabel]="true"-->
              <!--[prepend]="'cubes'"-->
              <!--[items]="tipientitaorganizzativa"-->
              <!--[placeholder]="'Tutti i tipi padre'"-->
              <!--[showValidation]="false"-->
              <!--[ttip]="'Tipo Padre'"-->
              <!--formControlName="padre"-->
            <!--&gt;-->
            <!--</app-control-select-model>-->

            <!--<app-control-select-model-->
              <!--[allowClear]="true"-->
              <!--[inline]="true"-->
              <!--[noLabel]="true"-->
              <!--[prepend]="'cubes'"-->
              <!--[items]="tipientitaorganizzativa"-->
              <!--[placeholder]="'Tutti i tipi figlio'"-->
              <!--[showValidation]="false"-->
              <!--[ttip]="'Tipo Figlio'"-->
              <!--formControlName="figlio"-->
            <!--&gt;-->
            <!--</app-control-select-model>-->

            <app-control-datepicker formControlName="data"
                                    [inline]="true" [noLabel]="true"
                                    [showValidation]="false" [ttip]="'validità'"></app-control-datepicker>

        <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>

      </form>
    </app-list-header-layout>
    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)"
                     [items]="items" [page]="getPage()" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <!--<div class="col">{{ item.getLabel() }}</div>-->
        </app-list-item>
      </li>
    </app-list-layout>
  `,
    standalone: false
})
export class TipoGerarchiaStrutturaListComponent extends CommonListComponent<TipoGerarchiaStruttura> implements OnInit {

  public items: TipoGerarchiaStruttura[] = [];

  public tipientitaorganizzativa: TipoEntitaOrganizzativa[];

  public tipiGerarchia: TipoGerarchia[];

  public constructor(public service: TipoGerarchiaStrutturaService,
                     public tipoGerarchiaService: TipoGerarchiaService,
                     public tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
                     protected navigationService: NavigationService,
                     protected changeDetector: ChangeDetectorRef,
                     protected route: ActivatedRoute,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);

  }

  public setItems(items: TipoGerarchiaStruttura[]) {
    this.items = items;
  }

  public getItems(): TipoGerarchiaStruttura[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      tipoGerarchia: new FormControl(null),
      padre: new FormControl(null),
      figlio: new FormControl(null),
      data: new FormControl(new Date())
    });
  }

  /**
   * Se ho selezionato un tipo non attivo alla data non devo inviarlo.
   */
  filterFormValue() {
    const value = this.filterForm.value;
    if (this.filterForm.value.padre && !this.filterForm.value.padre.belongToPeriod(new Date())) {
      value['padre'] = null;
    }
    if (this.filterForm.value.figlio && !this.filterForm.value.figlio.belongToPeriod(new Date())) {
      value['figlio'] = null;
    }
    return value;
  }

  /**
   * Inizializzo i valori sync delle select.
   * @returns {Observable<any>}
   */
  filterFormFetchOptions(): Observable<any> {
    return this.tipoGerarchiaService.getAll().pipe(map( (items2: TipoGerarchia[]) => {
      this.tipiGerarchia = items2;
      this.tipoEntitaOrganizzativaService.getAll({'data': new Date()}).pipe(map((items: TipoEntitaOrganizzativa[]) => {
        this.tipientitaorganizzativa = items;
      }));
    }));
  }

}

