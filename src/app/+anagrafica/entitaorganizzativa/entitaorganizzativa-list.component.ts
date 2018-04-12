import {Component, OnInit} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {Helpers} from '../../common/helpers/helpers';

@Component({
  selector: 'app-entitaorganizzativa',
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'entitaorganizzativa.list'"></app-layout-title>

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

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false" [ttip]="'validità'"></app-control-datepicker>

          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>

          <app-button-new class="ml-auto" [queryParams]="{'dataRif': getDataRif()}" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [table]="service.getTable(items)" [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="pl-2">
            <app-entitaorganizzativa-label [entity]="item"></app-entitaorganizzativa-label>
          </div>
        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class EntitaOrganizzativaListComponent extends CommonListComponent<EntitaOrganizzativa> implements OnInit {

  public items: EntitaOrganizzativa[] = [];

  public tipientitaorganizzativa: TipoEntitaOrganizzativa[];

  public dataRif = new Date();

  public constructor(public service: EntitaOrganizzativaService, protected route: ActivatedRoute,
                     private tipoService: TipoEntitaOrganizzativaService) {
    super(service, route);

    this.tipoService.getAll({'data': this.dataRif}).subscribe((items) => {
      this.tipientitaorganizzativa = items;
    });
  }

  public setItems(items: EntitaOrganizzativa[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      term: new FormControl(''),
      data: new FormControl(new Date()),
      tipo: new FormControl(null)
    });
    return fg;
  }

  /**
   * Quando cambia il valore della data devo scaricare i nuovi tipi attivi.
   */
  public filterFormOnChangeHook() {
    this.dataRif = this.filterForm.value.data;
    this.tipoService.getAll({'data': this.dataRif}).subscribe((items) => {
      this.tipientitaorganizzativa = items;
    });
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

  getDataRif() {
     return Helpers.formatDate(this.dataRif);
  }

}
