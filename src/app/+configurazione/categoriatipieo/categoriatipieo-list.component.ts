import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {NavigationService} from '../../core/navigation.service';
import {CategoriaTipiEo} from './categoriatipieo.model';
import {CategoriaTipiEoService} from './categoriatipieo.service';
import { ApiMessageService } from '../../core/api-message.service';

@Component({
    selector: 'app-categoriatipieo',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <!-- Title -->
    <app-layout-title [title]="'categoriatipieo.list'"></app-layout-title>

    <!-- Header : filtro e tasto new -->
    <app-list-header-layout>
        <form *ngIf="filterForm" class="form-inline" [formGroup]="filterForm">
          <app-control-text formControlName="descr" [inline]="true"
                            [noLabel]="true" [prepend]="'search'" [placeholder]="'descr'" [showValidation]="false">
          </app-control-text>

          <app-button-new [active]="canCreate" class="ms-auto" [route]="'create'"></app-button-new>
        </form>
    </app-list-header-layout>

    <!-- List -->
    <app-list-layout [loading]="loading" [table]="service.getTable(items)" [items]="items" [page]="getPage()"
                     [count]="count" (onChangePage)="onChangePage($event)">
      <li *ngFor="let item of items" [ngClass]="listItemClasses()">
        <app-list-item [item]="item" (onDelete)="onDelete(item.getId())">
          <div class="col">{{ item.getLabel() }}</div>
        </app-list-item>
      </li>
    </app-list-layout>
  `,
    standalone: false
})
export class CategoriaTipiEoListComponent extends CommonListComponent<CategoriaTipiEo> implements OnInit {

  public items: CategoriaTipiEo[] = [];

  public constructor(public service: CategoriaTipiEoService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected apiMessageService: ApiMessageService) {
    super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public setItems(items: CategoriaTipiEo[]) {
    this.items = items;
  }

  public getItems(): CategoriaTipiEo[] {
    return this.items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      descr: new FormControl('')
    });
  }

}
