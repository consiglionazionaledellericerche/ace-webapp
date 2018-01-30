import {Component, OnInit} from '@angular/core';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {CommonListComponent} from '../../common/common-list.component';

@Component({
  selector: 'app-persona',
  template:
  `
    <!-- Title -->
    <app-layout-title [title]="'persona.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout [noEdit]="true">
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="term"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>
        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [items]="items" [page]="page" [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" class="list-group-item">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())" [noEdit]="true">
          {{ item.getLabel() }}
        </app-list-item>
      </li>
    </app-list-layout>
  `
})
export class PersonaListComponent extends CommonListComponent<Persona> implements OnInit {

  public items: Persona[] = [];

  public constructor(protected service: PersonaService, protected route: ActivatedRoute) {
    super(service, route);
  }

  public setItems(items: Persona[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl('')
    });
  }

}
