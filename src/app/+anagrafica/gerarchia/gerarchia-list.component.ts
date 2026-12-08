
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Gerarchia} from './gerarchia.model';
import {GerarchiaService} from './gerarchia.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {Legend} from '../../common/model/legend.model';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import {ConfigService} from '../../core/config.service';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import { CommonListComponent } from '../../common/controller/common-list.component';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';

@Component({
    selector: 'app-gerarchia',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'gerarchia.list'"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-layout-legend [legend]="getLegend()"></app-layout-legend>

          <app-control-select-model
            [allowClear]="true"
            [placeholder]="'Tutte le tipologie'"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'sitemap'"
            [items]="tipigerarchia"
            [showValidation]="false"
            [ttip]="'tipogerarchia'"
            formControlName="tipo"
          >
          </app-control-select-model>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false"
                                  [ttip]="'gerarchia.validita'"></app-control-datepicker>

          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'"
                            [showValidation]="false"
                            [ttip]="'gerarchia.ricerca'">
          </app-control-text>

          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>
          <app-button-csv [loading]="loadingCsv" [active]="isFilterPresent()" (click)="getCsv()"></app-button-csv>
        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [hasEditValidita]="true"
                       [page]="getPage()" [count]="count" (onChangePage)="onChangePage($event)">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [hasEditValidita]="true" [item]="item" (onDelete)="onDelete(item.getId())">

            <!-- Padre -->
            <div class="col-sm-5 lello">
              <div  *ngIf="item.padre">
                <app-entitaorganizzativa-label [entity]="item.padre"></app-entitaorganizzativa-label>
              </div>
            </div>

            <div class="col-sm-1">
              <i class="fa fa-chevron-right" aria-hidden="true"></i>
            </div>

            <!-- Figlio -->
            <div class="col-sm-6 lello">
              <app-entitaorganizzativa-label [entity]="item.figlio"></app-entitaorganizzativa-label>
            </div>

          </app-list-item>
        </li>
      </app-list-layout>
    </div>

  `,
    standalone: false
})
export class GerarchiaListComponent extends CommonListComponent<Gerarchia> implements OnInit, CommonListCsvInterface<Gerarchia> {

  public items: Gerarchia[] = [];

  public tipigerarchia: TipoGerarchia[];

  public constructor(public service: GerarchiaService,
                     protected tipoService: TipoGerarchiaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: Gerarchia[]) {
    this.items = items;
  }

  public getItems(): Gerarchia[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl(''),
      data: new FormControl(new Date()),
      tipo: new FormControl(null)
    });
  }

  filterFormFetchOptions(): Observable<any> {
    return this.tipoService.forSelect().pipe(map((items) => {
      this.tipigerarchia = items;
    }));
  }

  public isFilterPresent(): Boolean {
    let filter = this.filterFormValue();
    return filter.tipo || filter.term;
  }

  public getLegend() {
    const legends = Legend.legendForGerarchia(this.items)
    return legends;
  }

}
