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

@Component({
  selector: 'app-gerarchia',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'gerarchia.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout [legend]="getLegend()">
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">

          <app-control-select-model
            [all]="true"
            [inline]="true"
            [noLabel]="true"
            [prepend]="'university'"
            [items]="tipigerarchia"
            [showValidation]="false"
            [minWidth]="'314px'"
            formControlName="tipo"
          >
          </app-control-select-model>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true" [showValidation]="false"
                                  [ttip]="'validità'"></app-control-datepicker>

          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>

        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="col-5">
            <div  *ngIf="item.padre">
              <small
                tooltip="{{ item.padre.tipo.getLabel() }}"
                placement="right"
                triggers="mouseenter:mouseleave"
              >{{ item.padre.getLabel()}}</small>
            </div>
          </div>
          <div class="col-1">
            <i class="fa fa-arrow-right" aria-hidden="true"></i>
          </div>
          <div class="col-6">
            <small
              tooltip="{{ item.figlio.tipo.getLabel() }}"
              placement="left"
              triggers="mouseenter:mouseleave"
            >{{ item.figlio.getLabel()}}</small>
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
    return this.service.buildLegend(this.items);
  }


}
