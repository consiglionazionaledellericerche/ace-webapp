import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {NavigationService} from '../../core/navigation.service';

@Component({
  selector: 'app-persona',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
  `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-title [title]="'persona.list'"></app-layout-title>

    <app-layout-wait [loaded]="initialized"></app-layout-wait>
    <div *ngIf="initialized">
      <!-- Title -->

      <!-- Header : filtro e tasto new -->
      <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="term" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'search'" [showValidation]="false">
          </app-control-text>

          <app-control-datepicker formControlName="data"
                                  [inline]="true" [noLabel]="true"
                                  [showValidation]="false" [ttip]="'appartenenza'"></app-control-datepicker>

          <app-button-new [active]="canCreate" class="ml-auto" [route]="'create'"></app-button-new>
        </form>
      </app-list-header-layout>

      <!-- List -->
      <app-list-layout [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                       [count]="count" (onChangePage)="onChangePage($event)">
        <li *ngFor="let item of items" [ngClass]="listItemClasses()">
          <app-list-item [item]="item" (onDelete)="onDelete(item.getId())" [noEdit]="false">
            <div class="col-sm">
              <em tooltip="{{ 'matricola' | translate }}"
                  placement="right"
                  triggers="mouseenter:mouseleave">{{ item.matricola }}</em>
            </div>
            <div class="col-sm-6">
              {{ item.getLabel() }}
            </div>
            <div class="col-sm">
              {{ item.username }}
            </div>
          </app-list-item>
        </li>
      </app-list-layout>
    </div>


  `
})
export class PersonaListComponent extends CommonListComponent<Persona> implements OnInit {

  public items: Persona[] = [];

  public constructor(public service: PersonaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService) {
    super(service, route, changeDetector, navigationService);
  }

  public setItems(items: Persona[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl(''),
      data: new FormControl()
    });
  }

}
