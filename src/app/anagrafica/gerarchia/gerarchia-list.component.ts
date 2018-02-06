import {Component, OnInit} from '@angular/core';
import {Gerarchia} from './gerarchia.model';
import {GerarchiaService} from './gerarchia.service';
import {CommonListComponent} from '../../common/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {TipoGerarchia} from '../../configurazione/tipogerarchia/tipogerarchia.model';
import {TipoGerarchiaService} from '../../configurazione/tipogerarchia/tipogerarchia.service';
import {TipoEntitaOrganizzativa} from '../../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {Legend} from '../../common/legend.model';

@Component({
  selector: 'app-gerarchia',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'gerarchia.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout [legend]="getLegend()">
        <form *ngIf="filterForm" class="form-inline clearfix" [formGroup]="filterForm">

          <app-control-select-model
            [all]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'university'"
            [items]="tipigerarchia"
            [showValidation]="false"
            [minWidth]="'314px'"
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

          <app-button-new class="ml-auto" [route]="'create'"></app-button-new>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">

          <!-- Padre -->
          <div class="col-sm-5 lello">
            <div  *ngIf="item.padre">
                <app-layout-legend [legend]="item.padre.tipo.getLegend()" [showText]="false"></app-layout-legend>
                <!--<span class="badge badge-pill badge-{{ item.padre.tipo.getLegend().color }}">{{item.padre.idnsip }}</span>-->
                {{item.padre.idnsip }}<br>
                {{ item.padre.denominazione }}
            </div>
          </div>

          <div class="col-sm-1">
            <i class="fa fa-chevron-right" aria-hidden="true"></i>
          </div>

          <!-- Figlio -->
          <div class="col-sm-6 lello">
              <app-layout-legend [legend]="item.figlio.tipo.getLegend()" [showText]="false"></app-layout-legend>
              <!--{{ item.figlio.getLabel()}}-->
              {{item.figlio.idnsip }}<br>
              {{ item.figlio.denominazione }}
          </div>

        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class GerarchiaListComponent extends CommonListComponent<Gerarchia> implements OnInit {

  public items: Gerarchia[] = [];

  public tipigerarchia: TipoGerarchia[];

  public constructor(protected service: GerarchiaService, protected route: ActivatedRoute,
                     protected tipoService: TipoGerarchiaService) {
    super(service, route);
    this.tipoService.getAll().subscribe((items) => {
      this.tipigerarchia = items;
    });
  }

  public setItems(items: Gerarchia[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    const fg = new FormGroup({
      term: new FormControl(''),
      data: new FormControl(new Date()),
      tipo: new FormControl(null)
    });

    // fg.controls['data'].valueChanges.subscribe( () => {
    //     this.tipoService.getAll({'data': fg.controls['data'].value}).subscribe((items) => {
    //       this.tipigerarchia = items;
    //     });
    //   }
    // );
    return fg;
  }

  public getLegend() {
    const legends = Legend.tipoEoForGerarchia(this.items)
    return legends;
  }


}
