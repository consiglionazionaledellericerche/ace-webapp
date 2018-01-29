import {Component, OnInit} from '@angular/core';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonListComponent} from '../../common/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-entitaorganizzativa',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'entitaorganizzativa.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="term"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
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
export class EntitaOrganizzativaListComponent extends CommonListComponent<EntitaOrganizzativa> implements OnInit {

  public items: EntitaOrganizzativa[] = [];

  public constructor(protected service: EntitaOrganizzativaService, protected route: ActivatedRoute) {
    super(service, route);
  }

  public setItems(items: EntitaOrganizzativa[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl('')
    });
  }

}
