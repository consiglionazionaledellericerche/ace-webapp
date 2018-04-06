import {Component, OnInit} from '@angular/core';
import {EntitaLocale} from './entitalocale.model';
import {EntitaLocaleService} from './entitalocale.service';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';

@Component({
  selector: 'app-entitalocale',
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'entitalocale.list'"></app-layout-title>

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

          <app-button-new class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [table]="service.getTable(items)"  [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="col-1">
            <span *ngIf="item.entOrganizzative.length > 0" class="badge badge-pill badge-light">
              {{ item.entOrganizzative.length }}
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
  `
})
export class EntitaLocaleListComponent extends CommonListComponent<EntitaLocale> implements OnInit {

  public items: EntitaLocale[] = [];

  public tipientitalocale: TipoEntitaLocale[];

  public constructor(public service: EntitaLocaleService, protected route: ActivatedRoute,
                     private tipoService: TipoEntitaLocaleService) {
    super(service, route);

    // this.tipoService.getAll({'data': new Date()}).subscribe((items) => {
    this.tipoService.getAll().subscribe((items) => {
      this.tipientitalocale = items;
    });
  }

  public setItems(items: EntitaLocale[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      term: new FormControl(''),
      tipo: new FormControl(null)
    });

    // fg.controls['data'].valueChanges.subscribe( () => {
    //     this.tipoService.getAll({'data': fg.controls['data'].value}).subscribe((items) => {
    //       this.tipientitalocale = items;
    //     });
    //   }
    // );
    return fg;
  }

}
