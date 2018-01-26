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
    <!-- Title -->
    <app-layout-title [title]="'ruolo.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout [filterForm]="filterForm">
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm" (ngSubmit)="onFilterSubmit()">
          <app-control-text formControlName="descr"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'descr'" [showValidation]="false">
          </app-control-text>
        </form>
    </app-list-header-layout>

    <!-- List -->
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

  public constructor(protected ruoloService: RuoloService, protected route: ActivatedRoute) {
    super(ruoloService, route);
  }

  public setItems(items: Ruolo[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      descr: new FormControl('')
    });
  }

}
