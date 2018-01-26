import {Component, OnInit} from '@angular/core';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';
import {CommonListComponent} from '../common/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-ruoli',
  template:
  `
    <app-layout-title [title]="'ruolo.list'"></app-layout-title>

    <app-list-header-layout [filterForm]="filterForm">
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm" (ngSubmit)="onFilterSubmit()">
          <app-control-text
                formControlName="descr"
                [noLabel]="true"
                [prepend]="'filter'"
                [placeholder]="'descr'"
                [showValidation]="false">
          </app-control-text>
        </form>
    </app-list-header-layout>
    <!--<div class="d-flex mb-3">-->
        <!--<div class="">-->
            <!--<form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm" (ngSubmit)="onFilterSubmit()">-->

                <!--<app-control-text-->
                        <!--formControlName="descr"-->
                        <!--[noLabel]="true"-->
                        <!--[prepend]="'filter'"-->
                        <!--[placeholder]="'descr'"-->
                        <!--[showValidation]="false">-->
                <!--</app-control-text>-->

            <!--</form>-->
        <!--</div>-->
        <!--<div class="ml-auto mt-2">-->
          <!--<app-button-new [route]="'create'"></app-button-new>-->
        <!--</div>-->
    <!--</div>-->

    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" class="list-group-item">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          {{ item.getLabel() }}
        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class RuoloListComponent extends CommonListComponent<Ruolo> implements OnInit {

  public items: Ruolo[] = [];

  public page = 0;

  public count = 0;

  public filterForm: FormGroup = new FormGroup({
    descr: new FormControl('')
  });

  public constructor(protected ruoloService: RuoloService, protected route: ActivatedRoute) {
    super(ruoloService, route);
  }

  public setItems(items: Ruolo[]) {
    this.items = items;
  }

  public setCount(count: number) {
    this.count = count;
  }

  public setPage(page: number) {
    this.page = page;
  }

  public getPage() {
    return this.page;
  }

  public getFilterForm(): FormGroup {
    return this.filterForm;
  }

  public getFilter() {
    if (this.filterForm) {
      return {
        'descr': this.filterForm.value.descr
      };
    } else {
      return {};
    }
  }

}
