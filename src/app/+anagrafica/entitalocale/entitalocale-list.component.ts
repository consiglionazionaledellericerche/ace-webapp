
import {map} from 'rxjs/operators';
import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {EntitaLocale} from './entitalocale.model';
import {EntitaLocaleService} from './entitalocale.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {NavigationService} from '../../core/navigation.service';
import {Observable} from 'rxjs';
import {ConfigService} from '../../core/config.service';
import { HttpClient } from '@angular/common/http';
import {ApiMessageService} from '../../core/api-message.service';
import { CommonListComponent } from '../../common/controller/common-list.component';
import { CommonListCsvInterface } from '../../common/controller/common-csv-list.interface';

@Component({
    selector: 'app-entitalocale',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'entitalocale.list'"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">

          <app-control-select-model
            [allowClear]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'globe'"
            [items]="tipientitalocale"
            [placeholder]="'Tutte le tipologie'"
            [showValidation]="false"
            [ttip]="'tipoentitalocale'"
            formControlName="tipo"
          >
          </app-control-select-model>

          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>
          <app-button-csv [loading]="loadingCsv" (click)="getCsv()"></app-button-csv>
        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [loading]="loading" [table]="service.getTable(items)"  [items]="items" [page]="getPage()"
                       [count]="count" (onChangePage)="onChangePage($event)">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
            <div class="col-1">
            <span *ngIf="item.entitaOrganizzative.length > 0" class="badge badge-pill badge-light">
              {{ item.entitaOrganizzative.length }}
            </span>
            </div>
            <div class="col-6">
            <span *ngIf="item.getIndirizzoPrincipale()">
              <i class="fa fa-map-marker"></i> {{ item.getIndirizzoPrincipale().getLabel() }}
            </span>
            </div>
            <div class="col-5">
              <span *ngIf="item.descr">{{ item.descr }}</span>
              <em class="text-muted" *ngIf="!item.descr"><small>Nessuna descrizione</small></em>
            </div>
          </app-list-item>
        </li>
      </app-list-layout>
    </div>


  `,
    standalone: false
})
export class EntitaLocaleListComponent extends CommonListComponent<EntitaLocale> implements OnInit, CommonListCsvInterface<EntitaLocale> {

  public items: EntitaLocale[] = [];

  public tipientitalocale: TipoEntitaLocale[];

  public constructor(public service: EntitaLocaleService,
                     private tipoService: TipoEntitaLocaleService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected configService: ConfigService,
                     protected httpClient: HttpClient,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: EntitaLocale[]) {
    this.items = items;
  }

  public getItems(): EntitaLocale[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl(''),
      tipo: new FormControl(null)
    });
  }

  filterFormFetchOptions(): Observable<any> {
    // this.tipoService.getAll({'data': new Date()}).subscribe((items) => {
    return this.tipoService.getAll().pipe(map((items) => {
      this.tipientitalocale = items;
    }));
  }

}
